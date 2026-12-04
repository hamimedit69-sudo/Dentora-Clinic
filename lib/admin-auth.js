import crypto from "crypto";

export const ADMIN_COOKIE = "dentora_admin";
export const ADMIN_MAX_AGE = 60 * 60 * 12; // 12 hours, in seconds

export function adminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_SECRET);
}

function sign(value) {
  return crypto.createHmac("sha256", process.env.ADMIN_SECRET).update(value).digest("hex");
}

export function makeToken() {
  const exp = String(Date.now() + ADMIN_MAX_AGE * 1000);
  return `${exp}.${sign(exp)}`;
}

function verifyToken(token) {
  if (!token || !adminConfigured()) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig) return false;
  const a = Buffer.from(sig);
  const b = Buffer.from(sign(exp));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  return Number(exp) > Date.now();
}

export function isAdmin(req) {
  return verifyToken(req.cookies.get(ADMIN_COOKIE)?.value);
}

export function passwordMatches(input) {
  if (!adminConfigured() || typeof input !== "string") return false;
  const a = crypto.createHash("sha256").update(input).digest();
  const b = crypto.createHash("sha256").update(process.env.ADMIN_PASSWORD).digest();
  return crypto.timingSafeEqual(a, b);
}
