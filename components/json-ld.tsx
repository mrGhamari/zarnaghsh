import { faqs, services } from '@/lib/content';
import { absoluteUrl, mapHref, site } from '@/lib/site';

export function JsonLd() {
  const businessId = absoluteUrl('/#business');
  const sameAs = [
    site.instagram && `https://instagram.com/${site.instagram}`,
    site.telegram && `https://t.me/${site.telegram}`,
  ].filter(Boolean);
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': businessId,
        name: `طلاکوب ${site.name}`,
        alternateName: [site.name, site.nameEn, `${site.nameEn} Gold Foil Stamping`],
        description: `خدمات طلاکوب روی کارتن، جعبه و کارت ویزیت در ${site.city}`,
        url: absoluteUrl('/'),
        logo: absoluteUrl('/icon-512.png'),
        image: absoluteUrl('/og.png'),
        telephone: site.phone,
        contactPoint: site.phones.map((p) => ({
          '@type': 'ContactPoint',
          telephone: p.tel,
          contactType: 'customer service',
          areaServed: 'IR',
          availableLanguage: 'fa',
        })),
        ...(site.email ? { email: site.email } : {}),
        priceRange: site.priceRange,
        address: {
          '@type': 'PostalAddress',
          streetAddress: site.streetAddress,
          addressLocality: site.city,
          addressRegion: site.region,
          addressCountry: 'IR',
        },
        geo: { '@type': 'GeoCoordinates', latitude: site.geo.latitude, longitude: site.geo.longitude },
        hasMap: mapHref,
        areaServed: { '@type': 'Country', name: 'Iran' },
        openingHours: site.openingHoursSchema,
        ...(sameAs.length ? { sameAs } : {}),
        knowsAbout: ['طلاکوب', 'Hot Foil Stamping', 'فویل طلایی', 'کلیشه طلاکوب', 'طلاکوب برجسته', 'بسته‌بندی'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'خدمات طلاکوبی',
          itemListElement: services.map((s) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: s.title,
              description: s.description,
              serviceType: 'Hot Foil Stamping',
              provider: { '@id': businessId },
              areaServed: { '@type': 'Country', name: 'Iran' },
            },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': absoluteUrl('/#website'),
        url: absoluteUrl('/'),
        name: `طلاکوب ${site.name}`,
        inLanguage: 'fa-IR',
        publisher: { '@id': businessId },
      },
      {
        '@type': 'WebPage',
        '@id': absoluteUrl('/#webpage'),
        url: absoluteUrl('/'),
        name: `طلاکوب ${site.name} | ${site.tagline}`,
        isPartOf: { '@id': absoluteUrl('/#website') },
        about: { '@id': businessId },
        inLanguage: 'fa-IR',
        primaryImageOfPage: absoluteUrl('/og.png'),
      },
      {
        '@type': 'FAQPage',
        '@id': absoluteUrl('/#faq'),
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON-LD must be raw JSON; escape "<" so content can never close the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
