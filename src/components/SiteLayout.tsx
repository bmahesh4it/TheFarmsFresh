import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, Phone, Sprout, X } from 'lucide-react';
import { useLang, type Text } from '../i18n';
import { CHECKED_ON } from '../data/support';

const NAV: { to: string; label: Text }[] = [
  { to: '/', label: ['Home', 'होम'] },
  { to: '/crops', label: ['Crops', 'फसलें'] },
  { to: '/calendar', label: ['Calendar', 'कैलेंडर'] },
  { to: '/schemes', label: ['Schemes', 'योजनाएं'] },
  { to: '/msp', label: ['MSP rates', 'एमएसपी'] },
  { to: '/guides', label: ['Guides', 'खेती गाइड'] },
  { to: '/help', label: ['Help', 'मदद'] },
];

export function SiteLayout() {
  const { lang, setLang, t } = useLang();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  const links = NAV.map((item) => (
    <NavLink
      key={item.to}
      to={item.to}
      end={item.to === '/'}
      className={({ isActive }) =>
        `rounded-lg px-3 py-2.5 font-medium ${
          isActive ? 'bg-sage-200 text-forest-900' : 'text-forest-800 hover:bg-sage-100'
        }`
      }
    >
      {t(item.label)}
    </NavLink>
  ));

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:p-3">
        {t(['Skip to content', 'सीधे सामग्री पर जाएं'])}
      </a>

      <div className="bg-forest-950 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 text-sm">
          <a href="tel:18001801551" className="flex items-center gap-2 py-1 hover:underline">
            <Phone className="h-4 w-4 shrink-0 text-harvest-400" aria-hidden="true" />
            <span>
              <span className="hidden sm:inline">{t(['Free farming advice: ', 'मुफ्त खेती सलाह: '])}</span>
              1800-180-1551
            </span>
          </a>
          <div className="flex overflow-hidden rounded-lg border border-white/30" role="group" aria-label="Language / भाषा">
            {(['en', 'hi'] as const).map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className={`px-3 py-1.5 font-semibold ${lang === code ? 'bg-harvest-400 text-forest-950' : 'hover:bg-white/10'}`}
              >
                {code === 'en' ? 'English' : 'हिंदी'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-forest-900/10 bg-cream-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="flex items-center gap-2.5 type-card text-forest-900">
            <Sprout className="h-7 w-7 text-forest-600" aria-hidden="true" />
            The Farms Fresh
          </Link>
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label={t(['Main', 'मुख्य'])}>
            {links}
          </nav>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-forest-900/20 px-3 py-2 font-medium lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            {t(['Menu', 'मेनू'])}
          </button>
        </div>
        {open && (
          <nav id="mobile-nav" className="grid grid-cols-2 gap-1 border-t border-forest-900/10 px-4 py-3 lg:hidden" aria-label={t(['Main', 'मुख्य'])}>
            {links}
          </nav>
        )}
      </header>

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-16 bg-forest-900 text-sage-200">
        <div className="mx-auto max-w-6xl space-y-4 px-4 py-10">
          <p className="type-card text-white">The Farms Fresh</p>
          <p className="max-w-3xl text-sm">
            {t([
              'This is a general information website, not a government website. Sowing dates, seed rates and advice vary by region and variety, so confirm with your Krishi Vigyan Kendra. Scheme rules can change, so check the official website before you apply.',
              'यह सामान्य जानकारी की वेबसाइट है, सरकारी वेबसाइट नहीं। बुवाई का समय, बीज दर और सलाह क्षेत्र व किस्म के अनुसार बदलती है, इसलिए कृषि विज्ञान केंद्र से पुष्टि करें। योजना के नियम बदल सकते हैं, आवेदन से पहले आधिकारिक वेबसाइट देखें।',
            ])}
          </p>
          <p className="text-sm">
            {t(['Schemes and MSP last checked: ', 'योजनाएं और एमएसपी अंतिम जांच: '])}
            {t(CHECKED_ON)}
          </p>
        </div>
      </footer>
    </div>
  );
}

export function PageHeader({ title, intro }: { title: Text; intro: Text }) {
  const { t } = useLang();
  return (
    <div className="border-b border-forest-900/10 bg-sage-100">
      <div className="mx-auto max-w-6xl px-4 py-9 sm:py-12">
        <h1 className="type-page text-forest-900">{t(title)}</h1>
        <p className="mt-3 max-w-2xl text-lg text-forest-800">{t(intro)}</p>
      </div>
    </div>
  );
}
