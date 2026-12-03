"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowUpLeft,
  Check,
  Clock,
  Copy,
  ExternalLink,
  RefreshCw,
  Terminal,
} from "lucide-react";

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import {
  ENTRIES,
  APTEL_PORTAL_PAGE,
  STALE_WARN_DAYS,
  faAgeDays,
  faDate,
  faDigits,
  faRelativeAge,
  fmtToman,
  type UpdateMode,
} from "@/lib/providers";

const MODE_LABEL: Record<UpdateMode, string> = {
  auto: "خودکار روزانه",
  hybrid: "ترکیبی (بخشی خودکار + بخشی دستی)",
  manual: "نیازمند بروزرسانی از داخل ایران",
};

const PART_LABEL: Record<string, string> = {
  public: "کاتالوگ عمومی",
  web: "وب‌سایت",
  shop: "فروشگاه آنلاین",
  portal: "اپ/پنل اختصاصی",
};

export function OperatorNoticesSection({
  entries,
  isFriday = false,
}: {
  entries: (typeof ENTRIES)[number][];
  isFriday?: boolean;
}) {
  const aptelEntry = entries.find((e) => e.key === "aptel" && e.personalized?.applies);
  const mciEntry = entries.find((e) => e.key === "mci");
  const irancellEntry = entries.find((e) => e.key === "irancell");
  const samantelEntry = entries.find((e) => e.key === "samantel");

  if (!aptelEntry && !mciEntry && !irancellEntry && !samantelEntry) return null;

  return (
    <section id="notices" aria-label="نکات و هشدارهای اپراتورها" className="mt-8 space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-sm font-bold text-foreground">نکات مهم اپراتورها</h2>
        <span className="text-xs text-muted-foreground">
          شرایط خاص قیمت‌گذاری و محدودیت‌های هر ارائه‌دهنده
        </span>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {aptelEntry && (
          <article className="flex flex-col rounded-xl border border-border bg-card p-4 shadow-xs text-xs leading-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: aptelEntry.accent }}
                />
                <h3 className="text-[13.5px] font-bold text-foreground">
                  {aptelEntry.nameFa} — بسته‌های اختصاصی «آپتل من»
                </h3>
              </div>
              <span className="rounded-md bg-amber-500/12 px-2 py-0.5 text-[10.5px] font-bold text-amber-700 dark:text-amber-300">
                ارزان‌تر با ورود به حساب
              </span>
            </div>

            <p className="mt-2 text-muted-foreground">{aptelEntry.personalized!.note}</p>

            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 rounded-lg border border-border bg-muted/45 px-3 py-2 text-[11.5px]">
              {aptelEntry.personalized!.samples.map((s) => (
                <div key={s.title} className="inline-flex items-center gap-1.5">
                  <span className="font-medium text-foreground">{s.title}:</span>
                  {s.price === 0 ? (
                    <span className="font-bold text-primary">رایگان</span>
                  ) : (
                    <span className="fa-num font-bold text-foreground">
                      {fmtToman(s.price)} ت
                    </span>
                  )}
                  {s.discountPct != null && (
                    <span className="fa-num text-[11px] font-bold text-amber-600 dark:text-amber-400">
                      ({faDigits(s.discountPct)}٪ تخفیف)
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-auto pt-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/50 pt-2.5 text-[11px]">
                <span className="text-muted-foreground/85">
                  {aptelEntry.personalized!.source ?? "منبع: پنل آپتل من"}
                </span>
                <a
                  href={APTEL_PORTAL_PAGE}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
                >
                  <span>مشاهده قیمت‌ها با ورود به پنل</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </article>
        )}

        {samantelEntry && (
          <article
            className={`flex flex-col rounded-xl border bg-card p-4 shadow-xs text-xs leading-6 ${
              isFriday ? "border-primary/45" : "border-border"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: samantelEntry.accent }}
                />
                <h3 className="text-[13.5px] font-bold text-foreground">
                  {samantelEntry.nameFa} — تخفیف ۴۰٪ جمعه‌ها
                </h3>
              </div>
              <span
                className={`rounded-md px-2 py-0.5 text-[10.5px] font-bold ${
                  isFriday
                    ? "bg-primary/12 text-primary"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {isFriday ? "امروز جمعه · تخفیف ۴۰٪ فعال" : "فقط روزهای جمعه"}
              </span>
            </div>

            <p className="mt-2 text-muted-foreground">
              در روزهای <strong className="text-foreground">جمعه</strong> (به وقت تهران)، ۱۴ بستهٔ
              عمومی سامانتل با <strong className="text-foreground">۴۰٪ تخفیف</strong> عرضه می‌شوند؛
              بسته‌یاب در روزهای جمعه این قیمت‌های تخفیف‌خورده را به‌صورت خودکار محاسبه و رتبه‌بندی
              می‌کند. در صفحهٔ خرید سامانتل (<span className="font-mono">payment.samantel.ir/package</span>)
              قبل از وارد کردن شماره ممکن است قیمت عادی نمایش داده شود و بلافاصله{" "}
              <strong className="text-foreground">پس از وارد کردن شمارهٔ سامانتل</strong> قیمت
              با ۴۰٪ تخفیف اعمال خواهد شد.
            </p>

            <div className="mt-auto pt-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/50 pt-2.5 text-[11px]">
                <span className="text-muted-foreground/85">مبنا: ساعت رسمی تهران</span>
                <a
                  href={samantelEntry.buyUrl ?? samantelEntry.site}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
                >
                  <span>صفحه خرید سامانتل</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </article>
        )}

        {mciEntry && (
          <article className="flex flex-col rounded-xl border border-border bg-card p-4 shadow-xs text-xs leading-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: mciEntry.accent }}
                />
                <h3 className="text-[13.5px] font-bold text-foreground">
                  {mciEntry.nameFa} — فروشگاه رسمی + اپ همراه من
                </h3>
              </div>
              <span className="rounded-md bg-muted px-2 py-0.5 text-[10.5px] font-bold text-muted-foreground">
                فروشگاه + اپ
              </span>
            </div>

            <p className="mt-2 text-muted-foreground">
              بسته‌های سیم‌کارت <strong className="text-foreground">انارستان</strong> فقط برای
              ترافیک <strong className="text-foreground">اینترنت داخلی</strong> هستند و با برچسب
              «فقط اینترنت داخلی» مشخص شده‌اند. کاتالوگ این اپراتور از دو منبع ادغام می‌شود:
              فروشگاه رسمی <span className="font-mono">shop.mci.ir</span> و پنل/اپلیکیشن{" "}
              <strong className="text-foreground">همراه من</strong> (my.mci.ir). برخی بسته‌ها —
              روبیکا، نامحدود با سقف مصرف منصفانه، آی‌نو، پنجره‌ی ۶ تا ۱۲، بلندمدت و «همه‌چیز
              تمام» — <strong className="text-foreground">فقط از اپ همراه من (my.mci.ir)
              قابل خریدند</strong> و در فروشگاه آنلاین نیستند؛ این بسته‌ها با برچسب «فروش فقط
              از اپ همراه من / my.mci.ir» مشخص شده‌اند و دکمه‌ی خریدشان مستقیم به my.mci.ir می‌رود
              (توجه کنید برخی از این بسته‌های اختصاصی اپ ممکن است برای همه مشترکان در دسترس نباشند).
            </p>

            <div className="mt-auto pt-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/50 pt-2.5 text-[11px]">
                <span className="font-mono text-muted-foreground/85" dir="ltr">
                  shop.mci.ir · my.mci.ir
                </span>
                <a
                  href="https://my.mci.ir/panel/packages/list/internet"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
                >
                  <span>پنل همراه من</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </article>
        )}

        {irancellEntry && (
          <article className="flex flex-col rounded-xl border border-border bg-card p-4 shadow-xs text-xs leading-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: irancellEntry.accent }}
                />
                <h3 className="text-[13.5px] font-bold text-foreground">
                  {irancellEntry.nameFa} — وب‌سایت + اپلیکیشن ایرانسل من
                </h3>
              </div>
              <span className="rounded-md bg-muted px-2 py-0.5 text-[10.5px] font-bold text-muted-foreground">
                وب‌سایت + اپ
              </span>
            </div>

            <p className="mt-2 text-muted-foreground">
              کاتالوگ این اپراتور از دو منبع ادغام می‌شود: وب‌سایت{" "}
              <span className="font-mono">irancell.ir</span> و اپلیکیشن{" "}
              <strong className="text-foreground">ایرانسل من</strong> (my.irancell.ir).
              برخی بسته‌ها — پنجره‌های تخفیف‌دار شبانه (۲ تا ۷ صبح) و صبحانه (۶ صبح تا
              ۱۲ ظهر)، اندازه‌های کوتاه‌مدت، بسته‌های ساعتی، فوتبالی پلاس و جونیور —{" "}
              <strong className="text-foreground">فقط از اپ ایرانسل من (my.irancell.ir)
              قابل خریدند</strong> و در فروشگاه آنلاین نیستند؛ این بسته‌ها با برچسب «فروش
              فقط از اپ ایرانسل من / my.irancell.ir» مشخص شده‌اند و دکمه‌ی خریدشان مستقیم
              به my.irancell.ir می‌رود (توجه کنید برخی از این بسته‌های اختصاصی اپ ممکن است
              برای همه مشترکان در دسترس نباشند). برای برخی اندازه‌ها قیمتِ اپ از وب‌سایت کمتر
              است (توضیح کارت را ببینید). برخی بسته‌ها هم فقط از وب‌سایت قابل خریدند و طرح‌های
              «تعرفه آزاد» و «اشتراک هر گیگ» به‌دلیل نداشتن حجم ثابت از رتبه‌بندی کنار
              گذاشته شده‌اند.
            </p>

            <div className="mt-auto pt-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/50 pt-2.5 text-[11px]">
                <span className="font-mono text-muted-foreground/85" dir="ltr">
                  irancell.ir · my.irancell.ir
                </span>
                <a
                  href="https://my.irancell.ir/dlp?id=proi"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
                >
                  <span>پنل ایرانسل من</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}

export function ProviderSourcesSection({ mounted }: { mounted: boolean }) {
  const { toast } = useToast();
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const copyCommand = async (id: string, cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(id);
      toast({
        title: "دستور کپی شد",
        description: cmd,
      });
      setTimeout(() => setCopiedCmd((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      toast({ title: "کپی انجام نشد", description: cmd });
    }
  };

  const iranBatchCmd = "npm run update:iran";

  return (
    <div className="space-y-6">
      {/* Header + Quick manual update bar */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-foreground">
            وضعیت بروزرسانی و منابع داده‌ی اپراتورها
          </h2>
          <p className="mt-1 text-xs leading-6 text-muted-foreground">
            <strong className="text-foreground">سامانتل</strong>، بخش عمومی{" "}
            <strong className="text-foreground">آپتل</strong>، وب‌سایت{" "}
            <strong className="text-foreground">ایرانسل</strong>،{" "}
            <strong className="text-foreground">ایرانسل (ثابت / TD-LTE)</strong> و صفحه‌ی جایگزین{" "}
            <strong className="text-foreground">همراه اول</strong> هر روز به‌طور{" "}
            <strong className="text-primary">خودکار</strong> در GitHub Actions بروزرسانی می‌شوند
            (زمان دقیق آخرین برداشت روی کارت هر اپراتور درج شده است).{" "}
            <strong className="text-foreground">فروشگاه و پنل همراه اول</strong> و{" "}
            <strong className="text-foreground">رایتل (همراه و مودم)</strong> از خارج ایران مسدودند و
            از داخل ایران (یا با HAR) تازه می‌شوند؛ بخش اپ{" "}
            <strong className="text-foreground">ایرانسل من</strong> و{" "}
            <strong className="text-foreground">آپتل من</strong> مسدودیت جغرافیایی ندارند اما
            به‌دلیل نیاز به ورود به حساب کاربری با{" "}
            <strong className="text-amber-600 dark:text-amber-400">فایل HAR</strong> بروزرسانی
            می‌شوند.
          </p>
        </div>
      </div>

      {/* One-command manual refresh helper */}
      <div className="rounded-xl border border-border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold text-foreground">
            <Terminal className="h-4 w-4 text-primary" />
            <span>بروزرسانی آسان اپراتورهای مسدود از داخل ایران</span>
          </div>
          <a
            href="https://github.com/M-Zoghi/baste-yab/blob/main/DATA.md"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
          >
            <span>راهنمای کامل + HAR (DATA.md)</span>
            <ArrowUpLeft className="h-3.5 w-3.5" />
          </a>
        </div>
        <p className="mt-1.5 text-xs leading-6 text-muted-foreground">
          داخل پوشه‌ی پروژه (پیشنهاد: کلون‌شده با{" "}
          <code dir="ltr" className="font-mono text-foreground">git clone</code> نه فایل ZIP) این
          دستور را از داخل ایران اجرا کنید تا{" "}
          <strong className="text-foreground">فروشگاه و پنل همراه اول (همراه و مودم)</strong>،
          کاتالوگ وب <strong className="text-foreground">ایرانسل</strong> و{" "}
          <strong className="text-foreground">رایتل (همراه و مودم)</strong> مستقیماً تازه شوند،
          سپس فایل‌های تغییریافته‌ی{" "}
          <code dir="ltr" className="font-mono text-foreground">src/data/providers/</code>{" "}
          را push یا در گیت‌هاب آپلود کنید. (بخش اپ ایرانسل من و آپتل من نیاز به{" "}
          <code dir="ltr" className="font-mono text-foreground">--input &lt;file.har&gt;</code>{" "}
          دارند و از هرجای دنیا قابل ضبط‌اند.)
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <code
            dir="ltr"
            className="flex-1 min-w-[240px] overflow-x-auto rounded-lg border border-border bg-muted/60 px-3 py-2 font-mono text-xs text-foreground"
          >
            {iranBatchCmd}
          </code>
          <button
            type="button"
            onClick={() => copyCommand("iran-batch", iranBatchCmd)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90 cursor-pointer whitespace-nowrap shrink-0"
          >
            {copiedCmd === "iran-batch" ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>{copiedCmd === "iran-batch" ? "کپی شد" : "کپی دستور"}</span>
          </button>
        </div>
      </div>

      {/* Per-operator status & last update grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ENTRIES.filter((e) => e.status === "live").map((e) => {
          const fetchedAt = e.doc?.source.fetchedAt ?? "";
          const age = mounted && fetchedAt ? faRelativeAge(fetchedAt) : null;
          const ageDays = mounted && fetchedAt ? faAgeDays(fetchedAt) : null;
          const partsEntries = Object.entries(e.doc?.source.parts ?? {});
          const stalePartDays = mounted
            ? partsEntries
                .map(([, part]) => faAgeDays(part.fetchedAt))
                .filter((d): d is number => d != null && d > STALE_WARN_DAYS)
            : [];
          const maxStaleDays = Math.max(
            ageDays != null && ageDays > STALE_WARN_DAYS ? ageDays : 0,
            ...stalePartDays,
          );
          const isStale = mounted && maxStaleDays > STALE_WARN_DAYS;

          const cmdKey =
            e.key === "rightel-tdlte" ? "rightel" : e.key === "mci-modem" ? "mci" : e.key;
          const singleCmd =
            e.key === "aptel"
              ? "node update/fetch-providers.mjs --only aptel --input my.aptel.ir.har"
              : e.key === "irancell"
                ? "node update/fetch-providers.mjs --only irancell --input my.irancell.ir.har"
                : `node update/fetch-providers.mjs --only ${cmdKey}`;

          return (
            <div
              key={e.key}
              className={`flex min-w-0 flex-col rounded-xl border p-4 shadow-xs text-xs leading-5 ${
                isStale
                  ? "border-amber-500/60 bg-amber-500/[0.06]"
                  : "border-border bg-card"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: e.accent }}
                  />
                  <span className="text-[13px] font-bold text-foreground">{e.nameFa}</span>
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10.5px] font-bold ${
                    e.updateMode === "auto"
                      ? "bg-primary/10 text-primary"
                      : e.updateMode === "hybrid"
                        ? "bg-sky-500/12 text-sky-700 dark:text-sky-300"
                        : "bg-amber-500/12 text-amber-700 dark:text-amber-300"
                  }`}
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>
                    {e.updateMode === "auto"
                      ? "خودکار روزانه"
                      : e.updateMode === "hybrid"
                        ? "ترکیبی (دستی + خودکار)"
                        : "دستی از ایران"}
                  </span>
                </span>
              </div>

              <div className="fa-num mt-2 text-foreground/90">
                آخرین بروزرسانی:{" "}
                <span className="font-bold">{fetchedAt ? faDate(fetchedAt) : "—"}</span>
                {age && <span className="ms-1 text-muted-foreground">({age})</span>}
              </div>

              {isStale && (
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-amber-500/35 bg-amber-500/12 px-2 py-1 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  <span className="fa-num">
                    نیاز به بروزرسانی ({faDigits(maxStaleDays)} روز از آخرین برداشت گذشته)
                  </span>
                </div>
              )}

              {partsEntries.length > 0 && (
                <div className="mt-2 space-y-1 rounded-lg border border-border bg-muted/55 px-2.5 py-2 text-[11px]">
                  {partsEntries.map(([partKey, part]) => {
                    const partAge = mounted && part.fetchedAt ? faRelativeAge(part.fetchedAt) : null;
                    const partAgeDays = mounted && part.fetchedAt ? faAgeDays(part.fetchedAt) : null;
                    const partStale = partAgeDays != null && partAgeDays > STALE_WARN_DAYS;
                    return (
                      <div key={partKey} className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                        <span className={partStale ? "font-semibold text-amber-700 dark:text-amber-300" : "text-muted-foreground"}>
                          {PART_LABEL[partKey] ?? partKey}
                          <span className="ms-1 opacity-75">
                            ({part.kind === "har" ? "دستی HAR" : "API"})
                          </span>
                        </span>
                        <span className={`fa-num font-semibold ${partStale ? "text-amber-700 dark:text-amber-300" : "text-foreground"}`}>
                          {faDate(part.fetchedAt)}
                          {partAge && (
                            <span className="ms-1 font-normal opacity-80">
                              ({partAge})
                            </span>
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="fa-num mt-1.5 text-[11px] text-muted-foreground">
                {faDigits(e.doc?.packages.length ?? 0)} بسته · {e.tech}
              </div>

              <p className="mt-1.5 text-[11px] text-muted-foreground">{MODE_LABEL[e.updateMode]}</p>

              <div className="mt-auto pt-3">
                <div className="flex items-center justify-between gap-2 border-t border-border/50 pt-2.5">
                  <span
                    className="truncate font-mono text-[10.5px] text-muted-foreground/80"
                    dir="ltr"
                  >
                    {e.doc?.source.endpoint}
                  </span>
                  {e.updateMode !== "auto" && (
                    <button
                      type="button"
                      onClick={() => copyCommand(e.key, singleCmd)}
                      title={`کپی: ${singleCmd}`}
                      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border px-2 py-1 text-[10.5px] font-bold text-foreground hover:bg-secondary cursor-pointer"
                    >
                      {copiedCmd === e.key ? (
                        <Check className="h-3 w-3 text-primary" />
                      ) : (
                        <Copy className="h-3 w-3 text-muted-foreground" />
                      )}
                      <span>کپی دستور</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function AwaitingPanel({
  entries,
  title,
}: {
  entries: (typeof ENTRIES)[number][];
  title: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-muted">
          <Clock className="h-5 w-5 text-muted-foreground" />
        </span>
        <div>
          <h2 className="text-base font-bold text-foreground">
            {title} — هنوز داده‌ای دریافت نشده
          </h2>
          <p className="mt-1 text-[13px] leading-6 text-muted-foreground">
            برای این ارائه‌دهنده‌ها هنوز داده‌ای ثبت نشده است. با یک ضمیمه‌ی HAR یا JSON از صفحه‌ی
            تعرفه‌ها می‌توانید داده‌ی آن‌ها را به فهرست اضافه کنید.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map((e) => (
          <div key={e.key} className="rounded-lg border border-border bg-muted/45 p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: e.accent }} />
                <span className="text-sm font-bold text-foreground">{e.nameFa}</span>
              </div>
              <span className="text-[11px] text-muted-foreground">{e.tech}</span>
            </div>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">{e.awaitingNote}</p>
          </div>
        ))}
      </div>

      <a
        href="https://github.com/M-Zoghi/baste-yab/blob/main/DATA.md"
        target="_blank"
        rel="noreferrer"
        className="mt-5 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
      >
        <span>راهنمای جمع‌آوری داده (DATA.md)</span>
        <ArrowUpLeft className="h-4 w-4" />
      </a>
    </div>
  );
}

export function AwaitingStrip({ entries }: { entries: (typeof ENTRIES)[number][] }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-border bg-card px-4 py-3 shadow-xs text-xs text-muted-foreground">
      <span className="font-bold text-foreground/80">در انتظار داده (نیازمند نمونه‌ی HAR):</span>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        {entries.map((e, idx) => (
          <TooltipProvider key={e.key}>
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="inline-flex cursor-help items-center gap-1.5 font-medium text-muted-foreground hover:text-foreground">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: e.accent }} />
                  <span>{e.nameFa}</span>
                  {idx < entries.length - 1 && (
                    <span aria-hidden="true" className="ms-1.5 text-border">·</span>
                  )}
                </span>
              </TooltipTrigger>
              <TooltipContent side="top" className="max-w-56 text-right">
                <div className="font-bold">{e.nameFa}</div>
                <div className="text-xs opacity-85">{e.awaitingNote}</div>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        ))}
      </div>
      <a
        href="https://github.com/M-Zoghi/baste-yab/blob/main/DATA.md"
        target="_blank"
        rel="noreferrer"
        className="ms-auto inline-flex items-center gap-1 font-bold text-primary hover:underline whitespace-nowrap"
      >
        <span>چطور کمک کنیم؟</span>
        <ArrowUpLeft className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}
