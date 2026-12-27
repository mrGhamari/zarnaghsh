import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ContactBar } from '@/components/contact-bar';
import { Header } from '@/components/header';
import { PhoneIcon, WhatsAppIcon } from '@/components/icons';
import { SiteFooter } from '@/components/site-footer';
import { guideBySlug, guides } from '@/lib/guides';
import { absoluteUrl, asset, site, whatsappLinks } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = guideBySlug((await params).slug);
  if (!guide) return {};
  const url = absoluteUrl(`/${guide.slug}/`);
  return {
    title: guide.metaTitle,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      type: guide.kind === 'guide' ? 'article' : 'website',
      locale: site.locale,
      url,
      siteName: `طلاکوب ${site.name}`,
      title: guide.metaTitle,
      description: guide.description,
      images: [{ url: absoluteUrl('/og.png'), width: 1200, height: 630, alt: guide.title }],
    },
    twitter: { card: 'summary_large_image', title: guide.metaTitle, description: guide.description },
  };
}

export default async function GuidePage({ params }: Props) {
  const guide = guideBySlug((await params).slug);
  if (!guide) notFound();

  const url = absoluteUrl(`/${guide.slug}/`);
  const updated = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { dateStyle: 'long' }).format(new Date(guide.updated));
  const related = guide.related.map(guideBySlug).filter((g) => g !== undefined);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: `طلاکوب ${site.name}`, item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: guide.label, item: url },
        ],
      },
      guide.kind === 'service'
        ? {
            '@type': 'Service',
            '@id': `${url}#service`,
            name: guide.title,
            description: guide.description,
            serviceType: 'Hot Foil Stamping',
            url,
            provider: { '@id': absoluteUrl('/#business'), '@type': 'LocalBusiness', name: `طلاکوب ${site.name}` },
            areaServed: { '@type': 'Country', name: 'Iran' },
          }
        : {
            '@type': 'Article',
            '@id': `${url}#article`,
            headline: guide.title,
            description: guide.description,
            inLanguage: 'fa-IR',
            mainEntityOfPage: url,
            image: absoluteUrl('/og.png'),
            datePublished: guide.updated,
            dateModified: guide.updated,
            author: { '@type': 'Organization', name: `طلاکوب ${site.name}`, url: absoluteUrl('/') },
            publisher: { '@id': absoluteUrl('/#business') },
          },
      ...(guide.faqs.length
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${url}#faq`,
              mainEntity: guide.faqs.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />

      <main id="top" className="pb-20 sm:pb-0">
        <article className="mx-auto max-w-3xl px-5 pt-28 pb-20 sm:px-8 sm:pt-36">
          <nav aria-label="مسیر صفحه" className="text-sm text-fg/50">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <a href={asset('/')} className="hover:text-accent">
                  طلاکوب {site.name}
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-fg/70">
                {guide.label}
              </li>
            </ol>
          </nav>

          <header className="mt-8">
            <h1 className="text-3xl font-black leading-snug text-fg sm:text-5xl sm:leading-tight">{guide.title}</h1>
            <p className="mt-6 text-lg leading-9 text-fg/70">{guide.lead}</p>
            <p className="mt-4 text-sm text-fg/45">به‌روزرسانی: {updated}</p>
          </header>

          <div className="mt-12 space-y-12">
            {guide.blocks.map((b) => (
              <section key={b.heading}>
                <h2 className="text-xl font-bold text-strong sm:text-2xl">{b.heading}</h2>
                {b.paragraphs.map((p) => (
                  <p key={p} className="mt-4 leading-9 text-fg/70">
                    {p}
                  </p>
                ))}
                {b.list && (
                  <ul className="mt-4 space-y-3">
                    {b.list.map((item) => (
                      <li key={item} className="flex gap-3 leading-8 text-fg/70">
                        <span aria-hidden="true" className="mt-3.5 size-1.5 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <aside aria-labelledby="cta-title" className="mt-16 rounded-2xl bg-surface p-6 sm:p-8">
            <h2 id="cta-title" className="text-xl font-bold text-strong">
              استعلام قیمت و مشاوره‌ی رایگان
            </h2>
            <p className="mt-3 leading-8 text-fg/65">
              طرح، ابعاد و تعداد کارتان را بفرستید تا قیمت دقیق و پیشنهاد مناسب را بگیرید.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
              {site.phones.map((p) => (
                <a
                  key={p.tel}
                  href={`tel:${p.tel}`}
                  className="foil-bg inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold text-ink-950 transition hover:opacity-90"
                >
                  <PhoneIcon className="size-5" />
                  <span dir="ltr">{p.display}</span>
                </a>
              ))}
              {whatsappLinks.map((w) => (
                <a
                  key={w.href}
                  href={w.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-strong underline-offset-8 hover:underline"
                >
                  <WhatsAppIcon className="size-5" />
                  واتساپ <span dir="ltr">{w.display}</span>
                </a>
              ))}
            </div>
          </aside>

          {guide.faqs.length > 0 && (
            <section aria-labelledby="faq-title" className="mt-16">
              <h2 id="faq-title" className="text-xl font-bold text-strong sm:text-2xl">
                سوالات متداول
              </h2>
              <div className="mt-6 border-t border-line">
                {guide.faqs.map((f) => (
                  <details key={f.q} className="group border-b border-line">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5">
                      <h3 className="font-semibold text-fg">{f.q}</h3>
                      <span aria-hidden="true" className="text-xl leading-none text-accent transition group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="pb-6 text-sm leading-8 text-fg/60">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {related.length > 0 && (
            <nav aria-labelledby="related-title" className="mt-16">
              <h2 id="related-title" className="text-sm text-fg/50">
                مطالب مرتبط
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                {related.map((g) => (
                  <li key={g.slug}>
                    <a
                      href={asset(`/${g.slug}/`)}
                      className="block rounded-xl border border-line p-4 font-semibold text-fg transition hover:border-accent/40 hover:text-accent"
                    >
                      {g.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </article>
      </main>

      <SiteFooter />
      <ContactBar />
    </>
  );
}
