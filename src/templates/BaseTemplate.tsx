import Image from 'next/image';
import Link from 'next/link';
import { AppConfig } from '@/utils/AppConfig';

/**
 * Root layout shell for all marketing pages.
 * Renders a sticky navbar, main content area, and footer.
 * @param props - Layout slots: optional left/center/right nav and required page content.
 * @returns The full-page layout wrapper element.
 */
export const BaseTemplate = (props: {
  leftNav?: React.ReactNode;
  centerNav?: React.ReactNode;
  rightNav?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <div className="flex min-h-screen flex-col bg-white text-gray-900 antialiased">
    {/* scrollaable top nav */}
    <header className="w-full bg-[#7A9E7E]">
      <p className="py-2 text-center text-[12.5px] font-semibold tracking-widest text-white uppercase">
        Free shipping from €45 · 45-day satisfaction guarantee
      </p>
    </header>

    {/* ── Sticky Navbar ── */}
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-[#FFFFFF] backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 lg:px-8">
        {/* ── Left: Logo (+ optional leftNav) ── */}
        <div className="flex items-center gap-6">
          <Link href="/" className="shrink-0 transition-transform hover:scale-105 active:scale-100">
            <Image
              src={AppConfig.logo}
              alt="Oscar Logo"
              width={100}
              height={100}
              className="h-auto w-10"
            />
          </Link>

          {props.leftNav && (
            <nav aria-label="Left navigation">
              <ul className="hidden items-center gap-6 text-xs font-bold tracking-widest text-gray-700 uppercase sm:flex">
                {props.leftNav}
              </ul>
            </nav>
          )}
        </div>

        {/* ── Center: primary nav ── */}
        <nav aria-label="Primary navigation">
          <ul className="hidden items-center gap-8 text-[14px] font-bold tracking-widest text-gray-700 uppercase sm:flex">
            {props.centerNav}
          </ul>
        </nav>

        {/* ── Right: locale switcher + icons ── */}
        <nav aria-label="Right navigation" className="flex justify-end">
          <ul className="flex items-center gap-4 text-[14px] font-bold tracking-widest text-gray-700 uppercase">
            {props.rightNav}
          </ul>
        </nav>
      </div>
    </header>

    {/* ── Page content ── */}
    <main className="flex-1">{props.children}</main>

    {/* ── Footer ── */}
    <footer className="border-t border-gray-100 bg-gray-50">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-gray-500 sm:flex-row sm:px-6 lg:px-8">
        <span>
          © {new Date().getFullYear()}{' '}
          <span className="font-semibold text-gray-700">{AppConfig.name}</span>. All rights
          reserved.
        </span>
        <p className="text-xs text-gray-400">Built with Next.js · TypeScript · Tailwind CSS</p>
      </div>
    </footer>
  </div>
);
