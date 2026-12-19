import { guides } from '@/lib/guides';
import { asset, site } from '@/lib/site';
import { Seal } from './seal';

const jalaliYear = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric' }).format(new Date());

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <nav aria-label="راهنمای طلاکوب">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-fg/60">
            {guides.map((g) => (
              <li key={g.slug}>
                <a href={asset(`/${g.slug}/`)} className="hover:text-accent">
                  {g.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 text-sm text-fg/45 sm:flex-row">
          <a href={asset('/')} className="flex items-center gap-3 hover:text-fg/70">
            <Seal className="size-8" compact title="" aria-hidden="true" />
            <span>
              © {jalaliYear} طلاکوب {site.name}
            </span>
          </a>
          <span>{site.address}</span>
        </div>
      </div>
    </footer>
  );
}
