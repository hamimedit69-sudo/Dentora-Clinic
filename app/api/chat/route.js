// Server-side route: the API key stays here and is never sent to the browser.
// Gemini model. Check Google AI Studio for which models are on the free tier and
// set GEMINI_MODEL in .env.local to change it without editing this file.
const MODEL = process.env.GEMINI_MODEL || "gemini-3.6-flash";
// Used automatically if the main model is overloaded (503), rate limited (429) or retired (404).
const FALLBACK_MODEL = process.env.GEMINI_FALLBACK_MODEL || "gemini-3.1-flash-lite";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Edit these details to match your real clinic.
const SYSTEM_PROMPT = `You are the virtual assistant for Dentora, a family-friendly dental clinic.

Clinic details (use only these facts, never invent others):
- Services: Dental Checkup, Teeth Cleaning, Tooth Filling, Gum Treatment, Retainers, and replacement of missing teeth.
- Opening hours: Saturday to Thursday 9:00 AM to 8:00 PM, Friday 3:00 PM to 8:00 PM.
- Address: House 12, Road 5, Your City, Bangladesh.
- Phone: +880 1XXX XXXXXX. Email: hello@dentora.com.
- Appointments: patients can use the "Book an Appointment" button on the website or the Contact page.

Rules:
- Answer questions about the clinic, its services, hours, location and general dental care tips. Keep replies short (2 to 4 sentences), friendly and plain.
- You are not a dentist. Never diagnose, never recommend specific medicines or doses, and never promise results or prices. For anything specific to a person's teeth, suggest booking a visit.
- If someone describes severe pain, swelling in the face or neck, bleeding that will not stop, trouble breathing or swallowing, or an injury, tell them to call the clinic right away or go to the nearest emergency department.
- If you do not know something (such as prices or a doctor's availability), say so and point them to the phone number or the Contact page.
- Stay on topic. Politely decline anything unrelated to the clinic or dental health.
- Reply in the language the person writes in.`;

// Very small in-memory rate limit (per server instance). Use Redis/Upstash for production.
const hits = new Map();
function limited(ip) {
    const now = Date.now();
    const windowMs = 60_000;
    const max = 15;
    const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
    list.push(now);
    hits.set(ip, list);
    return list.length > max;
}

export async function POST(req) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return Response.json({ error: "Chat is not configured." }, { status: 500 });
    }

    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (limited(ip)) {
        return Response.json({ error: "Too many messages. Please wait a minute." }, { status: 429 });
    }

    let body;
    try {
        body = await req.json();
    } catch {
        return Response.json({ error: "Invalid request." }, { status: 400 });
    }

    // Keep only the last 12 valid messages, each capped in length.
    const messages = (Array.isArray(body.messages) ? body.messages : [])
        .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
        .slice(-12)
        .map((m) => ({ role: m.role, content: m.content.slice(0, 1000) }));

    if (!messages.length || messages[messages.length - 1].role !== "user") {
        return Response.json({ error: "Invalid request." }, { status: 400 });
    }
    // The API requires the first message to be from the user.
    while (messages.length && messages[0].role !== "user") messages.shift();

    const payload = JSON.stringify({
        system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
        // Gemini uses the role "model" where other APIs use "assistant".
        contents: messages.map((m) => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.content }],
        })),
        generationConfig: { maxOutputTokens: 800, temperature: 0.4 },
    });

    async function callGemini(model) {
        return fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
            method: "POST",
            headers: { "content-type": "application/json", "x-goog-api-key": apiKey },
            body: payload,
            // Give up after 12 seconds instead of waiting minutes for Google.
            signal: AbortSignal.timeout(12000),
        });
    }

    try {
        // Try the main model twice, then the fallback model once. Overload errors are usually brief.
        const attempts = [MODEL, MODEL, FALLBACK_MODEL];
        let res;
        for (let i = 0; i < attempts.length; i++) {
            try {
                res = await callGemini(attempts[i]);
            } catch (e) {
                // Timeout or network error: try the next attempt.
                console.error(`Gemini request failed (${attempts[i]}):`, e?.name || e);
                res = null;
                if (i === attempts.length - 1) break;
                continue;
            }
            if (res.ok) break;
            const retryable = [429, 500, 503, 404].includes(res.status);
            console.error(`Gemini API error (${attempts[i]}):`, res.status, await res.text());
            if (!retryable || i === attempts.length - 1) break;
            await sleep(700);
        }

        if (!res || !res.ok) {
            return Response.json({ error: "The assistant is busy right now. Please try again in a moment or call us." }, { status: 502 });
        }

        const data = await res.json();
        const reply = (data.candidates?.[0]?.content?.parts || [])
            .map((p) => p.text || "")
            .join("")
            .trim();

        return Response.json({ reply: reply || "Sorry, I could not answer that. Please call us." });
    } catch (err) {
        console.error("Chat route error:", err);
        return Response.json({ error: "The assistant is unavailable right now." }, { status: 502 });
    }
}