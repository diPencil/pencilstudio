"use client";

import { useRef, useState, type RefObject } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronsUpDown,
  CircleHelp,
  Crown,
  Globe,
  FileText,
  Lightbulb,
  ListChecks,
  Tags,
  Paperclip,
  Plus,
  SendHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu as Menu,
  DropdownMenuTrigger as Trigger,
  DropdownMenuContent as Popup,
  DropdownMenuItem as Item,
  DropdownMenuLabel as Label,
  DropdownMenuSeparator as Divider,
} from "@/components/ui/dropdown-menu";
import { felizModels } from "@/lib/feliz/feliz";
import {
  felizTopics,
  type FelizTopic,
  type DemoModel,
} from "@/lib/feliz/feliz-demo";
import { companyUrl, reviewLabel } from "@/lib/feliz/company-website";
import styles from "./feliz-composer.module.css";

export type ChatModel = DemoModel | "gen" | "superfeliz";
export function modelArt(slug: ChatModel) {
  return slug === "superfeliz"
    ? "/macosdock/superfeliz.svg"
    : `/meet-feliz/${slug}.png`;
}
const modelIds: ChatModel[] = ["oper", "tech", "gen", "superfeliz"];
type Props = {
  ar: boolean;
  model: ChatModel;
  topic?: FelizTopic;
  setTopic: (topic?: FelizTopic) => void;
  setModel: (id: ChatModel) => void;
  onRequireAuth: (id: ChatModel) => void;
  text: string;
  setText: (value: string) => void;
  typed: string;
  inputRef: RefObject<HTMLTextAreaElement | null>;
  onStart: (message: string, plan: boolean) => void;
};

export function FelizComposer({
  ar,
  model,
  topic,
  setTopic,
  setModel,
  onRequireAuth,
  text,
  setText,
  typed,
  inputRef,
  onStart,
}: Props) {
  const filePicker = useRef<HTMLInputElement>(null);
  const [plan, setPlan] = useState(false);
  const [focused, setFocused] = useState(false);
  const [file, setFile] = useState<{ name: string; content: string } | null>(
    null,
  );
  const [reading, setReading] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [showLink, setShowLink] = useState(false);
  const [link, setLink] = useState("");
  const direction = ar ? "rtl" : "ltr";
  const selected = felizModels.find((m) => m.slug === model);
  const focus = () =>
    requestAnimationFrame(() =>
      inputRef.current?.focus({ preventScroll: true }),
    );
  const append = (value: string) => {
    setText([text.trim(), value].filter(Boolean).join("\n"));
    focus();
  };
  const enhance = ar
    ? "حدّد الأولويات، واشرح المخاطر، واقترح أول خطوة عملية مع مثال."
    : "Prioritize the work, flag risks, and give me one practical first step with an example.";
  const attach = async (files: FileList | null) => {
    if (!files?.length || reading) return;
    const next = files[0];
    if (
      files.length !== 1 ||
      !/\.(txt|md|csv|json)$/i.test(next.name) ||
      next.size > 32768
    ) {
      setError(
        ar
          ? "اختر ملف TXT أو MD أو CSV أو JSON واحد لحد ٣٢ كيلوبايت."
          : "Choose one TXT, MD, CSV or JSON file up to 32 KB.",
      );
      return;
    }
    setReading(true);
    setError("");
    try {
      const content = (await next.text()).trim();
      if (!content || content.includes("\0")) throw new Error();
      setFile({ name: next.name, content });
      focus();
    } catch {
      setError(
        ar
          ? "تعذّر قراءة الملف أو الملف فاضي."
          : "The file is empty or unreadable.",
      );
    } finally {
      setReading(false);
    }
  };
  const submit = () => {
    if (reading || !text.trim()) return;
    if (model === "gen" || model === "superfeliz") {
      onRequireAuth(model);
      return;
    }
    const context = [text.trim(), file && file.name + "\n" + file.content];
    onStart(context.filter(Boolean).join("\n\n"), plan);
  };
  const addLink = () => {
    const website = companyUrl(link);
    if (!website) {
      setError(
        ar
          ? "اكتب رابط موقع الشركة، زي example.com"
          : "Enter a company website, such as example.com.",
      );
      return;
    }
    append(`${reviewLabel(ar)}: ${website.href}`);
    setLink("");
    setShowLink(false);
    setError("");
  };
  const popup = {
    side: "top",
    sideOffset: 10,
    collisionPadding: 12,
    className: styles.popup,
  } as const;
  const topicLabel = topic
    ? ar
      ? topic.ar
      : topic.en
    : ar
      ? "موضوع السؤال"
      : "Question topic";
  const mode = plan
    ? ar
      ? "خطة المشروع"
      : "Project Plan"
    : ar
      ? "رد سريع"
      : "Quick answer";
  const modelLabel = ar ? selected?.nameAr : selected?.name;
  return (
    <div
      className={styles.editor}
      data-dragging={dragging}
      onDragOver={(e) => {
        if (e.dataTransfer.types.includes("Files")) {
          e.preventDefault();
          setDragging(true);
        }
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null))
          setDragging(false);
      }}
      onDrop={(e) => {
        setDragging(false);
        if (e.dataTransfer.files.length) {
          e.preventDefault();
          void attach(e.dataTransfer.files);
        }
      }}
    >
      <Input
        type="file"
        ref={filePicker}
        hidden
        className="hidden"
        accept=".txt,.md,.csv,.json"
        onChange={(e) => {
          void attach(e.currentTarget.files);
          e.currentTarget.value = "";
        }}
      />
      {showLink && (
        <div className={styles.link}>
          <Input
            autoFocus
            type="url"
            dir="ltr"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://example.com"
            aria-label={ar ? "موقع الشركة" : "Company website"}
            onKeyDown={(e) => {
              if (e.key === "Enter") addLink();
              if (e.key === "Escape") {
                setShowLink(false);
                setError("");
                focus();
              }
            }}
          />
          <Button type="button" size="sm" variant="primary" onClick={addLink}>
            {ar ? "أضف للتحليل" : "Add for review"}
          </Button>
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            aria-label={ar ? "إغلاق" : "Close"}
            onClick={() => {
              setShowLink(false);
              setError("");
              focus();
            }}
          >
            <X />
          </Button>
        </div>
      )}
      {reading && (
        <p role="status">{ar ? "جاري قراءة الملف…" : "Reading file…"}</p>
      )}
      {file && (
        <Button
          type="button"
          size="sm"
          variant="ghost"
          className={styles.chip}
          onClick={() => setFile(null)}
          aria-label={(ar ? "إزالة " : "Remove ") + file.name}
        >
          <FileText />
          <span className="truncate">{file.name}</span>
          <X />
        </Button>
      )}
      {error && (
        <p role="alert" className="mb-2 text-xs text-amber-200">
          {error}
        </p>
      )}
      <div className="relative">
        <Textarea
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              !e.shiftKey &&
              !e.nativeEvent.isComposing
            ) {
              e.preventDefault();
              submit();
            }
          }}
          rows={3}
          aria-label={ar ? "اسأل فيليز" : "Ask Feliz"}
          className={styles.area}
        />
        {!text && !focused && (
          <div className={styles.placeholder} aria-hidden>
            {typed}
            <span className="ms-1 inline-block h-4 w-[2px] animate-pulse bg-white/60 align-middle" />
          </div>
        )}
      </div>
      <div className={styles.tools}>
        <Menu dir={direction}>
          <Trigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className={styles.add}
              aria-label={ar ? "إضافة وأدوات" : "Add context and tools"}
            >
              <Plus />
            </Button>
          </Trigger>
          <Popup {...popup} align="start">
            <Item onSelect={() => filePicker.current?.click()}>
              <Paperclip />
              {ar ? "إرفاق ملف نصّي" : "Attach text file"}
            </Item>
            <Item onSelect={() => setShowLink(true)}>
              <Globe />
              {reviewLabel(ar)}
            </Item>
            <Item
              disabled={!text.trim() || text.includes(enhance)}
              onSelect={() => append(enhance)}
            >
              <Sparkles />
              {ar ? "تحسين السؤال" : "Enhance prompt"}
            </Item>
            <Item asChild>
              <Link href="/help" target="_blank" rel="noopener noreferrer">
                <CircleHelp />
                {ar ? "مركز المساعدة" : "Help Center"}
                <ArrowUpRight className="ms-auto" />
              </Link>
            </Item>
            <Divider />
            <Label>{ar ? "قوالب سريعة" : "Quick templates"}</Label>
            <Item
              onSelect={() =>
                append(
                  ar
                    ? "المشروع: \nالجمهور: \nالهدف: \nالميزانية: "
                    : "Project: \nAudience: \nGoal: \nBudget: ",
                )
              }
            >
              <ListChecks />
              {ar ? "ملخص المشروع" : "Project brief"}
            </Item>
            <Item
              onSelect={() =>
                append(
                  ar
                    ? "أحتاج ربط نظامي بـ … ما البيانات المطلوبة وخطوات الربط؟"
                    : "I need to connect my system to … What data and integration steps do I need?",
                )
              }
            >
              <Plus />
              {ar ? "ربط الأنظمة" : "Integrations"}
            </Item>
          </Popup>
        </Menu>
        <Menu dir={direction}>
          <Trigger asChild>
            <Button
              variant="ghost"
              className={styles.model}
              aria-label={
                (ar ? "اختيار النموذج، " : "Choose model, ") + modelLabel
              }
            >
              <Image
                draggable={false}
                src={modelArt(model)}
                alt=""
                width={20}
                height={20}
              />
              {modelLabel}
              <ChevronDown />
            </Button>
          </Trigger>
          <Popup {...popup} align="start">
            <Label>{ar ? "نماذج فيليز" : "Feliz models"}</Label>
            {modelIds.map((id) => {
              const m = felizModels.find((item) => item.slug === id);
              if (!m) return null;
              return (
                <Item
                  key={id}
                  onSelect={() => {
                    if (m.tier === "PRO") onRequireAuth(id);
                    else {
                      if (id !== model) setTopic();
                      setModel(id);
                      focus();
                    }
                  }}
                >
                  <Image
                    draggable={false}
                    src={modelArt(id)}
                    alt=""
                    width={24}
                    height={24}
                  />
                  <span className="flex-1">
                    <b>{ar ? m.nameAr : m.name}</b>
                    <small>{ar ? m.roleAr : m.roleEn}</small>
                  </span>
                  {m.tier === "PRO" ? (
                    <span className={styles.pro}>
                      <Crown />
                      PRO
                    </span>
                  ) : id === model ? (
                    <Check className="text-blue-400" />
                  ) : (
                    <small>{ar ? "مجاني" : "Free"}</small>
                  )}
                </Item>
              );
            })}
            <Divider />
            <Item asChild>
              <Link href="/superfeliz#models">
                {ar ? "قارن النماذج" : "Compare models"}
                <ArrowUpRight className="ms-auto" />
              </Link>
            </Item>
          </Popup>
        </Menu>
        <Menu dir={direction}>
          <Trigger asChild>
            <Button
              variant="ghost"
              className={styles.topic}
              data-selected={Boolean(topic)}
              aria-label={topicLabel}
              title={topicLabel}
            >
              <Tags />
              <span>{topicLabel}</span>
              <ChevronsUpDown />
            </Button>
          </Trigger>
          <Popup
            {...popup}
            className={styles.popup + " " + styles.topics}
            align="start"
          >
            <div className="grid grid-cols-2 gap-1">
              {(["oper", "tech"] as const).map((id) => (
                <div key={id}>
                  <Label className="flex items-center gap-2">
                    <Image
                      draggable={false}
                      src={modelArt(id)}
                      alt=""
                      width={17}
                      height={17}
                    />
                    {id === "oper"
                      ? ar
                        ? "أعمال"
                        : "Business"
                      : ar
                        ? "تقنية"
                        : "Technology"}
                  </Label>
                  {felizTopics
                    .filter((item) => item.model === id)
                    .map((item) => (
                      <Item
                        key={item.id}
                        data-selected={topic?.id === item.id}
                        onSelect={() => {
                          setTopic(topic?.id === item.id ? undefined : item);
                          setModel(id);
                          focus();
                        }}
                      >
                        {ar ? item.ar : item.en}
                        {topic?.id === item.id && <Check className="ms-auto" />}
                      </Item>
                    ))}
                </div>
              ))}
            </div>
            <Divider />
            <Item disabled={!topic} onSelect={() => setTopic()}>
              <X />
              {ar ? "إلغاء تحديد الموضوع" : "Clear topic"}
            </Item>
          </Popup>
        </Menu>
        <Menu dir={direction}>
          <Trigger asChild>
            <Button
              variant="ghost"
              className={styles.mode}
              aria-label={mode}
              data-plan={plan}
            >
              {plan ? <ListChecks /> : <Lightbulb />}
              <span>{mode}</span>
              <ChevronDown />
            </Button>
          </Trigger>
          <Popup {...popup} align="end" className={styles.popup + " " + styles.modes}>
            <Item onSelect={() => setPlan(false)}>
              <Lightbulb />
              {ar ? "رد سريع" : "Quick answer"}
              {!plan && <Check className="ms-auto" />}
            </Item>
            <Item onSelect={() => setPlan(true)}>
              <ListChecks />
              {ar ? "خطة المشروع" : "Project Plan"}
              {plan && <Check className="ms-auto" />}
            </Item>
          </Popup>
        </Menu>
        <Button
          className={styles.send}
          variant="primary"
          onClick={submit}
          disabled={reading || !text.trim()}
          aria-label={
            plan
              ? ar
                ? "ابدأ التخطيط"
                : "Start planning"
              : ar
                ? "اسأل الآن"
                : "Ask now"
          }
        >
          <span>
            {plan
              ? ar
                ? "ابدأ التخطيط"
                : "Start planning"
              : ar
                ? "اسأل الآن"
                : "Ask now"}
          </span>
          <SendHorizontal className="rtl:-scale-x-100" />
        </Button>
      </div>
    </div>
  );
}
