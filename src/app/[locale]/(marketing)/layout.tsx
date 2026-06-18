import { getTranslations, setRequestLocale } from 'next-intl/server';
import { LocaleSwitcherNav } from '@/components/LocaleSwitcherNav';
import { NavLink } from '@/components/NavLink';
import { Link } from '@/libs/I18nNavigation';
import { BaseTemplate } from '@/templates/BaseTemplate';

export default async function Layout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations({
    locale,
    namespace: 'RootLayout',
  });

  return (
    <BaseTemplate
      centerNav={
        <>
          <li>
            <NavLink href="/">{t('home_link')}</NavLink>
          </li>
          <li>
            <NavLink href="/supplements">{t('supplements_link')}</NavLink>
          </li>
          <li>
            <NavLink href="/our-story">{t('our_story_link')}</NavLink>
          </li>
          <li>
            <NavLink href="/ingredients">{t('ingredients_link')}</NavLink>
          </li>
        </>
      }
      rightNav={
        <>
          {/* Locale switcher: NL | FR style */}
          <li>
            <LocaleSwitcherNav />
          </li>

          {/* Search icon */}
          <li>
            <button
              type="button"
              aria-label="Search"
              className="flex items-center justify-center rounded-full p-1.5 text-gray-600 transition-colors hover:text-primary"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </button>
          </li>

          {/* Cart icon */}
          <li>
            <Link
              href="/cart"
              aria-label="Shopping bag"
              className="flex items-center justify-center rounded-full p-1.5 text-gray-600 transition-colors hover:text-primary"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <line x1="3" x2="21" y1="6" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
            </Link>
          </li>
        </>
      }
    >
      {props.children}
    </BaseTemplate>
  );
}
