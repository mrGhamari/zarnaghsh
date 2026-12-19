import { site } from '@/lib/site';
import { Seal } from './seal';

const navItems = [
  { href: '#services', label: 'خدمات' },
  { href: '#works', label: 'نمونه‌کار' },
  { href: '#faq', label: 'سوالات' },
  { href: '#contact', label: 'تماس' },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-ink-950/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5" aria-label={`طلاکوب ${site.name} — صفحه اصلی`}>
          <Seal className="size-9" compact title="" aria-hidden="true" />
          <span className="text-lg font-black text-gold-200">{site.name}</span>
        </a>

        <nav aria-label="منوی اصلی">
          <ul className="flex items-center gap-5 text-sm text-gold-50/70 sm:gap-8">
            {navItems.map((item, i) => (
              <li key={item.href} className={i < 3 ? 'hidden sm:block' : undefined}>
                <a href={item.href} className="transition hover:text-gold-200">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
