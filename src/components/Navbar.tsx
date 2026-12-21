import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Sparkles, Sprout, X } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { activeContent, previewContent, setPreviewProposal } = useSiteContent();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const navLinks = [
    { label: 'Fresh Categories', href: isHome ? '#categories' : '/#categories', isRoute: false },
    { label: 'Agriculture Hub', href: isHome ? '#agriculture' : '/#agriculture', isRoute: false },
    { label: 'Editorial Articles', href: isHome ? '#articles' : '/#articles', isRoute: false },
    ...activeContent.customPages
      .filter((page) => page.showInNav)
      .map((page) => ({
        label: page.navLabel,
        href: `/page/${page.slug}`,
        isRoute: true,
      })),
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#143628]/10 bg-[#faf8f4]/90 backdrop-blur-md">
      {previewContent && (
        <div className="bg-[#c88a2e] px-4 py-2 text-center text-xs font-semibold text-[#0d2118]">
          <span>
            Previewing AI Build (v{previewContent.version}) — Not yet deployed to production.
          </span>{' '}
          <Link to="/admin" className="ml-2 underline underline-offset-2">
            Return to Admin Studio
          </Link>
          <button
            type="button"
            onClick={() => setPreviewProposal(null)}
            className="ml-3 rounded bg-[#0d2118]/15 px-2 py-0.5 hover:bg-[#0d2118]/25"
          >
            Exit Preview
          </button>
        </div>
      )}

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#143628] text-[#faf8f4] shadow-sm transition-transform group-hover:scale-105">
            <Sprout className="h-5 w-5 text-[#dfa244]" />
          </div>
          <div>
            <span className="font-editorial block text-lg font-bold tracking-tight text-[#143628]">
              {activeContent.brandName}
            </span>
            <span className="block text-[11px] font-medium tracking-wide text-[#2f7556] uppercase">
              {activeContent.domain}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navLinks.map((link) =>
            link.isRoute ? (
              <Link
                key={link.href}
                to={link.href}
                className="text-sm font-medium text-[#143628]/80 transition-colors hover:text-[#143628]"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-[#143628]/80 transition-colors hover:text-[#143628]"
              >
                {link.label}
              </a>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/admin"
            className="inline-flex items-center gap-2 rounded-full border border-[#143628]/20 bg-[#edf4ef] px-4 py-2 text-xs font-semibold text-[#143628] transition-all hover:border-[#143628] hover:bg-[#143628] hover:text-white"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Admin AI Studio
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-[#143628] hover:bg-[#edf4ef] md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#143628]/10 bg-[#faf8f4] px-4 pb-5 pt-3 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) =>
              link.isRoute ? (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[#143628] hover:bg-[#edf4ef]"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[#143628] hover:bg-[#edf4ef]"
                >
                  {link.label}
                </a>
              ),
            )}
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#143628] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Sparkles className="h-4 w-4 text-[#dfa244]" />
              Open Admin AI Studio
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
