import PageHero from "../components/PageHero";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import BookingModal from "../components/BookingModal";

export const metadata = {
    title: "Contact Us | Dentora",
    description:
        "Book a visit or send Dentora a message. Find our address, phone number, email and opening hours.",
};


const INFO = [
    { title: "Visit us", lines: ["House 12, Road 5", "Mirpur2, Bangladesh"] },
    { title: "Call us", lines: ["+880 1826176880"] },
    { title: "Email us", lines: ["aousafhamim46@gmail.com"] },
];

const HOURS = [
    { day: "Saturday to Thursday", time: "9:00 AM to 8:00 PM" },
    { day: "Friday", time: "3:00 PM to 8:00 PM" },
];

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-[#eef2f6] p-1.5 sm:p-2">
            <PageHero
                active="contact"
                line1="Let's Talk"
                line2="About Your Smile"
                text="Questions, appointments or a second opinion. Send us a message and we will get back to you quickly."
            />

            {/* Form + details */}
            <section className="mx-auto mt-2 w-full max-w-[120rem] rounded-3xl bg-white px-4 py-12 sm:px-6 sm:py-16 lg:rounded-[1.75rem] lg:px-8 lg:py-20">
                <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
                    <div>
                        <h2 className="max-w-xl text-3xl font-medium leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                            Send us a message
                        </h2>
                        <p className="mt-5 mb-8 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                            Fill in the form and our team will reply within one working day.
                        </p>
                        <ContactForm />
                    </div>

                    <aside className="grid content-start gap-4">
                        {INFO.map((i) => (
                            <div key={i.title} className="rounded-3xl bg-[#eef2f6] p-5 sm:p-6">
                                <h3 className="text-lg font-medium text-slate-900">{i.title}</h3>
                                {i.lines.map((l) => (
                                    <p key={l} className="mt-1 text-sm text-slate-600">{l}</p>
                                ))}
                            </div>
                        ))}

                        <div className="rounded-3xl bg-gradient-to-br from-slate-500 to-slate-800 p-5 text-white sm:p-6">
                            <h3 className="text-lg font-medium">Opening hours</h3>
                            <dl className="mt-3 grid gap-2 text-sm">
                                {HOURS.map((h) => (
                                    <div key={h.day} className="flex items-center justify-between gap-4 border-t border-white/25 pt-2 first:border-0 first:pt-0">
                                        <dt className="text-white/85">{h.day}</dt>
                                        <dd className="font-medium">{h.time}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </aside>
                </div>
            </section>

            {/* Map: replace the src with your Google Maps embed link */}
            <section className="mx-auto mt-2 w-full max-w-[120rem] overflow-hidden rounded-3xl bg-white p-2 lg:rounded-[1.75rem]">
                <div className="aspect-[16/9] overflow-hidden rounded-2xl bg-slate-200 sm:aspect-[21/9]">
                    <iframe
                        title="Dentora clinic location"
                        src="https://www.google.com/maps?q=Dhaka&output=embed"
                        className="h-full w-full border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </section>

            <Footer />
            <BookingModal />
        </main>
    );
}