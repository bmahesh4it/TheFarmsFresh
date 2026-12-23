import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Menu, Sprout, X } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { content } = useSiteContent();
  const location = useLocation();

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Fresh Categories', to: '/categories' },
    { label: 'Agriculture Hub', to: '/agriculture' },
    { label: 'Journal', to: '/articles' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#143628]/10 bg-[#faf8f4]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#143628] text-[#faf8f4] shadow-sm transition-transform group-hover:scale-105">
            <Sprout className="h-5 w-5 text-[#dfa244]" />
          </div>
          <div>
            <span className="font-editorial block text-lg font-bold tracking-tight text-[#143628]">
              {content.brandName}
            </span>
            <span className="block text-[11px] font-medium tracking-wide text-[#2f7556] uppercase">
              {content.domain}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? 'font-semibold text-[#143628]'
                    : 'text-[#143628]/75 hover:text-[#143628]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/admin"
            className="inline-flex items-center gap-2 rounded-full border border-[#143628]/20 bg-[#edf4ef] px-4 py-2 text-xs font-semibold text-[#143628] transition-all hover:border-[#143628] hover:bg-[#143628] hover:text-white"
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            CMS View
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
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#143628] hover:bg-[#edf4ef]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#143628] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <LayoutDashboard className="h-4 w-4 text-[#dfa244]" />
              Open CMS View
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
