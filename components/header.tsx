import { asset, site } from '@/lib/site';
import { Seal } from './seal';
import { ThemeToggle } from './theme-toggle';

// Items with `mobile` stay visible on small screens; the rest show from the sm breakpoint.
const navItems = [
  { href: `${asset('/')}#services`, label: 'خدمات' },
  { href: asset('/gheymat-talakoob/'), label: 'قیمت', mobile: true },
  { href: `${asset('/')}#works`, label: 'نمونه‌کار' },
  { href: `${asset('/')}#faq`, label: 'سوالات' },
  { href: `${asset('/')}#contact`, label: 'تماس', mobile: true },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-bg/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5 sm:gap-6 sm:px-8">
        <a href={asset('/')} className="flex items-center gap-2.5" aria-label={`طلاکوب ${site.name} — صفحه اصلی`}>
          <Seal className="size-9" compact title="" aria-hidden="true" />
          <span className="text-lg font-black text-brand">{site.name}</span>
        </a>

        <nav aria-label="منوی اصلی" className="ms-auto">
          <ul className="flex items-center gap-5 text-sm text-fg/70 sm:gap-8">
            {navItems.map((item) => (
              <li key={item.href} className={item.mobile ? undefined : 'hidden sm:block'}>
                <a href={item.href} className="transition hover:text-brand">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
