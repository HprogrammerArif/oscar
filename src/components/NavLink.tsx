'use client';

import { Link, usePathname } from '@/libs/I18nNavigation';

/**
 * Navigation link that applies the primary brand colour when active
 * and on hover, following the project's i18n-aware routing.
 * @param props - The link href and child content to render.
 * @returns An anchor element styled for active and inactive states.
 */
export const NavLink = (props: { href: string; children: React.ReactNode }) => {
  const pathname = usePathname();
  const isActive = pathname === props.href;

  return (
    <Link
      href={props.href}
      aria-current={isActive ? 'page' : undefined}
      className={[
        'transition-colors hover:text-primary',
        isActive ? 'text-primary' : 'text-[#737373]',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {props.children}
    </Link>
  );
};
