"use client";

import { useActionState, useEffect, useLayoutEffect, useRef, useState } from "react";

import { Content } from "@radix-ui/react-dialog";
import { Clock3, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import { InputOTP } from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import { PencilButton } from "@/components/ui/pencil-button";
import { workRequest } from "@/lib/portfolio/open-work";
import { enterPreview, hasPreviewAccess, previewWait } from "./actions";

function isAsk(path: string) {
  return /^\/ask(?:feliz)?\/?(?:[?#]|$)/.test(path);
}

function previewPath(raw: string | null) {
  if (!raw || !URL.canParse(raw, window.location.href)) return null;
  const url = new URL(raw, window.location.href);
  if (
    url.origin !== window.location.origin ||
    (!isAsk(url.pathname) && !/^\/works?(?:\/|$)/.test(url.pathname))
  )
    return null;
  return url.pathname + url.search + url.hash;
}

function PasswordForm({ path, ar, locked, onLock }: {
  path: string;
  ar: boolean;
  locked: boolean;
  onLock: (ms: number) => void;
}) {
  const form = useRef<HTMLFormElement>(null);
  const ask = isAsk(path);
  const label = ask ? (ar ? "ابدأ المحادثة" : "Start chat") : (ar ? "عرض الأعمال" : "View work");
  const [code, setCode] = useState("");
  const [state, action, pending] = useActionState(async (_previous: string, data: FormData) => {
    const result = await enterPreview(ask, data);
    if (result !== "ok") setCode("");
    if (typeof result === "number") {
      onLock(result);
      return "";
    }
    return result;
  }, "");
  const busy = locked || pending || state === "ok";
  useEffect(() => {
    if (state === "ok") window.location.assign(path);
  }, [state, path]);
  const message =
    locked
      ? ar
        ? "استنفدت المحاولات الثلاث. يمكنك المحاولة مجددًا عند انتهاء العدّاد."
        : "Three incorrect attempts. Try again when the timer ends."
      : state === "invalid"
        ? ar
          ? "كلمة المرور غير صحيحة."
          : "Incorrect password."
        : state === "empty"
          ? ar
            ? "يرجى إدخال كلمة المرور."
            : "Enter your password."
          : "";
  return (
    <form ref={form} action={action}>
      <DialogTitle className="text-3xl font-normal leading-tight text-neutral-950 ltr:tracking-tight">
        {ask ? (ar ? "اسأل فيليز" : "Ask Feliz is") : (ar ? "أعمالنا" : "Our work is")}{" "}
        <span className="font-light italic text-neutral-500">
          {ar ? "قريبًا" : "coming soon"}
        </span>
      </DialogTitle>
      <DialogDescription className="mb-5 mt-2 text-pretty text-sm leading-relaxed text-neutral-600">
        {ask
          ? ar
            ? "أدخل كلمة المرور لبدء محادثة مع فيليز قبل الإطلاق."
            : "Enter your password to chat with Feliz before launch."
          : ar
          ? "لتصفّح أعمالنا قبل الإطلاق، تحتاج إلى دعوة خاصة أو كلمة مرور."
          : "You’ll need a private invitation or a password to browse our work before launch."}
      </DialogDescription>
      <InputOTP
        className="opacity-0 [&::-ms-reveal]:hidden [&::-ms-clear]:hidden"
        pushPasswordManagerStrategy="none"
        value={code}
        onChange={setCode}
        onComplete={() => { if (!busy) form.current?.requestSubmit(); }}
        readOnly={busy}
        pattern="[0-9٠-٩]*"
        dir="ltr"
        type="password"
        name="password"
        autoComplete="current-password"
        inputMode="numeric"
        maxLength={4}
        aria-label={ar ? "كلمة المرور" : "Password"}
        aria-invalid={!code && !!message}
        aria-describedby="work-error"
        render={({ slots }) => (
          <div dir="ltr" aria-hidden className="grid w-full grid-cols-4 gap-3">
            {slots.map(({ char, isActive }, index) => (
              <span
                key={index}
                data-active={isActive}
                className="flex h-14 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-xl text-neutral-950 transition-colors data-[active=true]:border-[#2057ff] data-[active=true]:bg-white data-[active=true]:ring-2 data-[active=true]:ring-blue-100"
              >
                {char && "●"}
              </span>
            ))}
          </div>
        )}
      />
      <p
        role="status"
        id="work-error"
        className="text-sm text-red-700 empty:hidden mt-2"
      >
        {!code && message}
      </p>
      <PencilButton
        type="submit"
        fullWidth
        iconColor="original"
        variant="primary"
        hoverLabel={label + (ar ? " ←" : " →")}
        className="mt-5"
        disabled={busy || code.length !== 4}
        loading={pending}
      >
        {label}
      </PencilButton>
    </form>
  );
}

export function WorkGate() {
  const [seconds, setSeconds] = useState(60);
  const [open, setOpen] = useState(false);
  const [wait, setWait] = useState(0);
  useEffect(() => {
    if (!open) return;
    let active = true;
    void previewWait().then(ms => {
      if (active && ms > 0) setWait(ms);
    }).catch(() => {
      // The server also enforces the cooldown on every submission.
    });
    return () => { active = false; };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const end = Date.now() + (wait || 60_000);
    const tick = () => {
      const time = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setSeconds(time);
      if (!time) {
        if (wait) setWait(0);
        else setOpen(false);
      }
    };
    tick();
    const interval = window.setInterval(tick, 250);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [open, wait]);
  const [preview, setPreview] = useState<{ path: string; ar: boolean } | null>(
    null,
  );
  useLayoutEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const show = (path: string) => {
      setWait(0);
      setSeconds(60);
      setOpen(true);
      setPreview({
        path,
        ar:
          document.documentElement.lang === "ar" ||
          query.get("lang") === "ar" ||
          (!query.has("lang") && localStorage.getItem("locale") === "ar"),
      });
    };
    const requested = previewPath(query.get("askPreview") ?? query.get("workPreview"));
    if (requested) {
      show(requested);
      const url = new URL(location.href);
      url.searchParams.delete("workPreview");
      url.searchParams.delete("askPreview");
      window.history.replaceState(null, "", url);
    }
    let active = true;
    async function request(path: string) {
      try {
        const allowed = await hasPreviewAccess(isAsk(path));
        if (!active) return;
        if (allowed) window.location.assign(path);
        else show(path);
      } catch {
        if (active) show(path);
      }
    }
    function click(e: MouseEvent) {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        e.shiftKey ||
        !(e.target instanceof Element)
      )
        return;
      const link = e.target.closest("a");
      if (!link || link.target === "_blank" || link.hasAttribute("download"))
        return;
      const path = previewPath(link.href);
      if (!path) return;
      e.preventDefault();
      e.stopPropagation();
      void request(path);
    }
    function navigate(e: Event) {
      if (!(e instanceof CustomEvent) || typeof e.detail !== "string") return;
      const path = previewPath(e.detail);
      if (!path) return;
      e.preventDefault();
      void request(path);
    }
    window.addEventListener("click", click, true);
    window.addEventListener(workRequest, navigate);
    return () => {
      active = false;
      window.removeEventListener("click", click, true);
      window.removeEventListener(workRequest, navigate);
    };
  }, []);
  if (!preview) return null;
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogPortal>
        <DialogOverlay className="z-[300] bg-black/15 backdrop-blur-[3px] duration-300 motion-reduce:animate-none" />
        <Content
          dir={preview.ar ? "rtl" : "ltr"}
          className="motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 motion-safe:data-[state=open]:zoom-in-95 motion-safe:data-[state=open]:slide-in-from-bottom-3 motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=closed]:zoom-out-95 duration-300 ease-out fixed start-1/2 top-1/2 z-[301] w-[calc(100%-2rem)] max-w-[400px] -translate-y-1/2 rounded-3xl border border-neutral-200 bg-white p-7 shadow-xl outline-none ltr:-translate-x-1/2 rtl:translate-x-1/2 sm:p-8"
        >
          <div
            role="timer"
            aria-label={preview.ar ? "الوقت المتبقي" : "Time left"}
            className="mb-4 flex items-center gap-1.5 text-sm font-medium text-[#2057ff]"
          >
            <Clock3 size={16} aria-hidden />
            <span dir="ltr" className="tabular-nums">
              {seconds === 60
                ? "01:00"
                : "00:" + String(seconds).padStart(2, "0")}
            </span>
          </div>
          <PasswordForm path={preview.path} ar={preview.ar} locked={wait > 0} onLock={setWait} />
          <DialogClose asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute end-4 top-4 rounded-full text-neutral-500"
              aria-label={preview.ar ? "إغلاق" : "Close"}
            >
              <X />
            </Button>
          </DialogClose>
        </Content>
      </DialogPortal>
    </Dialog>
  );
}
