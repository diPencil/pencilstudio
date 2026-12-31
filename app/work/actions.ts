"use server";

import { unlockPreview, canViewPreview, cooldownMs } from "@/lib/portfolio/work-access";

export async function previewWait() {
  return cooldownMs();
}

export async function enterPreview(ask: boolean, data: FormData) {
  const password = data.get("password");
  if (typeof password !== "string" || !password) return "empty";
  return unlockPreview(
    password.replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x660)),
    ask,
  );
}

export async function hasPreviewAccess(ask: boolean) {
  return canViewPreview(ask);
}
