'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/libs/I18nNavigation';
import { routing } from '@/libs/I18nRouting';

/**
 * Renders locale options as inline text links (e.g. NL | FR).
 * Active locale is highlighted; clicking an inactive locale switches the language.
 * @returns The locale switcher navigation element.
 */
export const LocaleSwitcherNav = () => {
  const t = useTranslations('LocaleSwitcher');
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();

  const handleSwitch = (next: string) => {
    if (next === locale) {
      return;
    }
    const { search } = window.location;
    router.push(`${pathname}${search}`, { locale: next, scroll: false });
  };

  return (
    <span className="flex items-center gap-1 text-xs font-bold tracking-widest">
      {routing.locales.map((loc, idx) => (
        <span key={loc} className="flex items-center gap-1">
          {idx > 0 && (
            <span className="text-gray-300 select-none" aria-hidden="true">
              |
            </span>
          )}
          <button
            type="button"
            onClick={() => {
              handleSwitch(loc);
            }}
            aria-label={t('change_language')}
            aria-current={loc === locale ? 'true' : undefined}
            className={
              loc === locale
                ? 'cursor-default text-primary uppercase'
                : 'text-gray-400 uppercase transition-colors hover:text-primary'
            }
          >
            {loc.toUpperCase()}
          </button>
        </span>
      ))}
    </span>
  );
};
