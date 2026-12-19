import { MoonIcon, SunIcon } from './icons';

/** Plain button: the click handler lives in the inline theme script in app/layout.tsx, so no client JS is shipped. */
export function ThemeToggle() {
  return (
    <button
      type="button"
      data-theme-toggle=""
      aria-label="تغییر حالت روشن و تیره"
      title="حالت روشن / تیره"
      className="grid size-9 place-items-center rounded-full text-fg/70 transition hover:bg-fg/5 hover:text-brand"
    >
      <SunIcon className="size-5 light:hidden" />
      <MoonIcon className="hidden size-5 light:block" />
    </button>
  );
}
