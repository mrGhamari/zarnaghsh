import { Header } from '@/components/header';
import { ArrowIcon, InstagramIcon, MailIcon, PhoneIcon, TelegramIcon, WhatsAppIcon } from '@/components/icons';
import { JsonLd } from '@/components/json-ld';
import { BoxArt, WorkArt } from '@/components/package-art';
import { Seal } from '@/components/seal';
import { faqs, foils, services, steps, works } from '@/lib/content';
import { site } from '@/lib/site';

const fa = (n: number) => new Intl.NumberFormat('fa-IR', { minimumIntegerDigits: 2, useGrouping: false }).format(n);
const jalaliYear = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric' }).format(new Date());
const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('سلام، برای سفارش طلاکوب از سایت زرنقش پیام می‌دهم.')}`;
const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

type Social = { icon: typeof MailIcon; label: string; href: string; handle: string };

const socials = (
  [
    { icon: TelegramIcon, label: 'تلگرام', href: `https://t.me/${site.telegram}`, handle: site.telegram },
    { icon: InstagramIcon, label: 'اینستاگرام', href: `https://instagram.com/${site.instagram}`, handle: site.instagram },
    { icon: MailIcon, label: site.email, href: `mailto:${site.email}`, handle: site.email },
  ] as Social[]
).filter((s) => s.handle);

function Section({ id, label, title, children }: { id: string; label: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-gold-300/10 py-16 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
        <div>
          <p className="text-sm text-gold-300">{label}</p>
          <h2 id={`${id}-title`} className="mt-3 text-2xl font-bold leading-snug text-gold-50 sm:text-3xl">
            {title}
          </h2>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd />
      <Header />

      <main id="top" className="pb-20 sm:pb-0">
        {/* HERO */}
        <section aria-labelledby="hero-title" className="pt-28 pb-16 sm:pt-40 sm:pb-28">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="text-sm text-gold-300">طلاکوب گرم (هات‌فویل) روی بسته‌بندی</p>
              <h1 id="hero-title" className="mt-5 font-black leading-[1.3]">
                <span className="block text-5xl sm:text-6xl lg:text-7xl">
                  <span className="foil-text">طلاکوب</span> {site.name}
                </span>
                <span className="mt-4 block text-xl font-medium text-gold-50/80 sm:text-2xl">
                  چاپ طلاکوب روی کارتن، جعبه و بسته‌بندی
                </span>
              </h1>
              <p className="mt-6 max-w-lg text-base leading-8 text-gold-50/60 sm:text-lg sm:leading-9">
                لوگو و بج طلایی برندتان را روی کارتن، جعبه، لیبل و ساک دستی ماندگار کنید؛ از ساخت کلیشه تا تحویل در{' '}
                {site.city} و ارسال به سراسر ایران.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a
                  href={`tel:${site.phone}`}
                  className="foil-bg inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-bold text-ink-950 transition hover:opacity-90"
                >
                  <PhoneIcon className="size-5" />
                  مشاوره و سفارش
                </a>
                <a
                  href={whatsappHref}
                  {...external}
                  className="inline-flex items-center gap-2 font-semibold text-gold-100 underline-offset-8 hover:underline"
                >
                  <WhatsAppIcon className="size-5" />
                  ارسال طرح در واتساپ
                </a>
              </div>
            </div>

            <div className="mx-auto w-full max-w-60 sm:max-w-md">
              <BoxArt sweepId="hero-sweep" className="w-full" />
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <Section id="services" label="خدمات" title="هر چیزی که بخواهید طلایی شود">
          <ol className="grid gap-x-12 sm:grid-cols-2">
            {services.map((s, i) => (
              <li key={s.id} className="flex gap-4 border-b border-gold-300/10 py-6">
                <span className="pt-0.5 text-sm tabular-nums text-gold-300/70">{fa(i + 1)}</span>
                <div>
                  <h3 className="font-bold text-gold-50">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-7 text-gold-50/55">{s.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* WORKS */}
        <Section id="works" label="نمونه‌کار" title="طلاکوب روی هر نوع بسته‌بندی">
          <ul className="grid grid-cols-3 gap-3 sm:gap-6">
            {works.map((w, i) => (
              <li key={w.title}>
                <figure>
                  <div className="aspect-square rounded-xl bg-ink-900 p-2 sm:rounded-2xl sm:p-6">
                    <WorkArt work={w} id={`work-${i}`} className="size-full" />
                  </div>
                  <figcaption className="mt-3 text-xs leading-6 text-gold-50/70 sm:text-sm">{w.title}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <h3 className="text-sm text-gold-50/55">رنگ‌های فویل</h3>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {foils.map((f) => (
                <li key={f.name} className="flex items-center gap-2 text-sm text-gold-50/80">
                  <span aria-hidden="true" className={`${f.className} size-4 rounded-full`} />
                  {f.name}
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {/* PROCESS */}
        <Section id="process" label="مراحل سفارش" title="از طرح شما تا بسته‌ی طلاکوب‌شده">
          <ol className="grid gap-10 sm:grid-cols-3 sm:gap-8">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="text-sm tabular-nums text-gold-300/70">{fa(i + 1)}</span>
                <h3 className="mt-2 font-bold text-gold-50">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-7 text-gold-50/55">{s.description}</p>
              </li>
            ))}
          </ol>
        </Section>

        {/* FAQ */}
        <Section id="faq" label="سوالات متداول" title="درباره‌ی طلاکوب">
          <div className="border-t border-gold-300/10">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-gold-300/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5">
                  <h3 className="font-semibold text-gold-50">{f.q}</h3>
                  <span
                    aria-hidden="true"
                    className="text-xl leading-none text-gold-300 transition group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-6 text-sm leading-8 text-gold-50/60">{f.a}</p>
              </details>
            ))}
          </div>
        </Section>

        {/* CONTACT */}
        <Section id="contact" label="تماس" title="بسته‌بندی‌تان را طلایی کنید">
          <p className="max-w-lg leading-8 text-gold-50/60">
            طرح، لوگو یا حتی ایده‌تان را بفرستید. مشاوره و استعلام قیمت رایگان است.
          </p>
          <a
            href={`tel:${site.phone}`}
            className="mt-8 inline-block text-4xl font-black tracking-wide text-gold-100 transition hover:text-gold-300 sm:text-5xl"
            dir="ltr"
          >
            {site.phoneDisplay}
          </a>
          <address className="mt-10 grid gap-6 not-italic sm:grid-cols-3">
            <div>
              <p className="text-sm text-gold-50/45">آدرس</p>
              <p className="mt-1.5 text-gold-50">{site.address}</p>
            </div>
            <div>
              <p className="text-sm text-gold-50/45">ساعت کاری</p>
              <p className="mt-1.5 text-gold-50">{site.openingHours}</p>
            </div>
            <div>
              <p className="text-sm text-gold-50/45">پیام</p>
              <a
                href={whatsappHref}
                {...external}
                className="mt-1.5 inline-flex items-center gap-1.5 text-gold-50 hover:text-gold-300"
              >
                واتساپ
                <ArrowIcon className="size-4" />
              </a>
            </div>
          </address>
          {socials.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-6">
              {socials.map(({ icon: Icon, label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(href.startsWith('http') ? external : {})}
                    className="inline-flex items-center gap-2 text-sm text-gold-50/70 hover:text-gold-300"
                  >
                    <Icon className="size-4" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Section>
      </main>

      <footer className="border-t border-gold-300/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 text-sm text-gold-50/45 sm:flex-row sm:px-8">
          <div className="flex items-center gap-3">
            <Seal className="size-8" compact title="" aria-hidden="true" />
            <span>
              © {jalaliYear} طلاکوب {site.name}
            </span>
          </div>
          <span>{site.address}</span>
        </div>
      </footer>

      {/* mobile quick-contact bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-gold-300/10 bg-ink-950/90 p-3 backdrop-blur-xl sm:hidden">
        <a
          href={`tel:${site.phone}`}
          className="foil-bg flex items-center justify-center gap-2 rounded-full py-3 font-bold text-ink-950"
        >
          <PhoneIcon className="size-5" />
          تماس
        </a>
        <a
          href={whatsappHref}
          {...external}
          className="flex items-center justify-center gap-2 rounded-full border border-gold-300/25 py-3 font-semibold text-gold-100"
        >
          <WhatsAppIcon className="size-5" />
          واتساپ
        </a>
      </div>
    </>
  );
}
