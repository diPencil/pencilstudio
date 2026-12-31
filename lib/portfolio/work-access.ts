import "server-only";
import { redirect } from "next/navigation";
import { createHash, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies, headers } from "next/headers";

const derive = promisify(scrypt);
const work = {
  cookieName: "pencil-work-preview",
  salt: "acd9d67316dc498a66a3ee53b005fa0c",
  verifier: Buffer.from(
  "ae28e4366d9cdc765280a8c3686c5b708901995b3bb464580a891c6fd2eab5b3",
  "hex",
  ),
};
const askFeliz = {
  cookieName: "pencil-askfeliz-preview",
  salt: "862d74b81fd472a01530b12b2a8b913d",
  verifier: Buffer.from("616fc8d1068a04688c61a448fed40907eb05610c451bf9ee6aca094037f68c80", "hex"),
};

export const lockedMetadata = {
  title: "Private preview | PENCIL Studio",
  robots: { index: false, follow: false },
};

function valid(token: Buffer, verifier: Buffer) {
  return timingSafeEqual(createHash("sha256").update(token).digest(), verifier);
}

export async function canViewPreview(ask: boolean) {
  const enabled = ask ? process.env.ASKFELIZ_PREVIEW_PUBLIC : process.env.WORK_PREVIEW_PUBLIC;
  if (enabled === "true") return true;
  const { cookieName, verifier } = ask ? askFeliz : work;
  const token = (await cookies()).get(cookieName)?.value;
  return (
    !!token && /^[a-f0-9]{64}$/.test(token) && valid(Buffer.from(token, "hex"), verifier)
  );
}

export function canViewWork() {
  return canViewPreview(false);
}

// The reverse proxy must supply the client address. State is per server process.
const attempts = new Map<string, { count: number; expires: number }>();

async function clientAddress() {
  const h = await headers();
  return h.get("x-real-ip") || h.get("x-forwarded-for")?.split(",")[0].trim() || "local";
}

export async function cooldownMs() {
  const entry = attempts.get(await clientAddress());
  return entry && entry.count >= 3 ? Math.max(0, entry.expires - Date.now()) : 0;
}

export async function unlockPreview(password: string, ask: boolean) {
  const { cookieName, salt, verifier } = ask ? askFeliz : work;
  const key = await clientAddress();
  const now = Date.now();
  for (const [address, entry] of attempts) {
    if (entry.expires <= now) attempts.delete(address);
  }
  const entry = attempts.get(key) ?? { count: 0, expires: 0 };
  if (entry.count >= 3) return entry.expires - now;
  if (!/^\d{4}$/.test(password)) return "invalid";
  entry.count++;
  entry.expires = now + (entry.count === 3 ? 60_000 : 3_600_000);
  attempts.set(key, entry);
  const token = (await derive(password, salt, 32)) as Buffer;
  if (!valid(token, verifier)) return entry.count >= 3 ? entry.expires - now : "invalid";
  attempts.delete(key);
  (await cookies()).set(cookieName, token.toString("hex"), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60,
  });
  return "ok";
}

export async function requireWorkAccess(path: string, lang?: string) {
  if (await canViewWork()) return;
  const query = new URLSearchParams({ workPreview: path });
  if (lang === "ar" || lang === "en") query.set("lang", lang);
  redirect("/?" + query);
}
