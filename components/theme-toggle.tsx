'use client';

import { THEME_KEY } from '@/lib/theme';
import { MoonIcon, SunIcon } from './icons';

export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Private mode or blocked storage: the switch still works for this visit.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="تغییر حالت روشن و تیره"
      title="حالت روشن / تیره"
      className="grid size-9 place-items-center rounded-full text-fg/70 transition hover:bg-fg/5 hover:text-brand"
    >
      <SunIcon className="size-5 light:hidden" />
      <MoonIcon className="hidden size-5 light:block" />
    </button>
  );
}
