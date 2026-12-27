import { site, whatsappLinks } from '@/lib/site';
import { PhoneIcon, WhatsAppIcon } from './icons';

/** Fixed call / WhatsApp bar on phones. */
export function ContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t border-line bg-bg/90 p-3 backdrop-blur-xl sm:hidden">
      <a
        href={`tel:${site.phone}`}
        className="foil-bg flex items-center justify-center gap-1.5 rounded-full py-3 font-bold text-ink-950"
      >
        <PhoneIcon className="size-5" />
        تماس
      </a>
      {whatsappLinks.map((w) => (
        <a
          key={w.href}
          href={w.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`واتساپ ${w.display}`}
          className="flex items-center justify-center gap-1.5 rounded-full border border-accent/25 py-3 text-sm font-semibold text-strong"
        >
          <WhatsAppIcon className="size-5" />
          <span dir="ltr">{w.short}</span>
        </a>
      ))}
    </div>
  );
}
