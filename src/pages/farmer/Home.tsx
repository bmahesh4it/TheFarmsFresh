import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CalendarDays, IndianRupee, Landmark, Phone, Wheat } from 'lucide-react';
import { useLang, type Text } from '../../i18n';
import { CALENDAR } from '../../data/crops';
import { GUIDES } from '../../data/guides';
import { HELPLINES, MSP_TABLES, SCHEMES } from '../../data/support';

const TOPICS: { to: string; icon: typeof Wheat; title: Text; text: Text }[] = [
  { to: '/crops', icon: Wheat, title: ['Crop information', 'फसल जानकारी'], text: ['Sowing time, seed, water and pests for 15 crops', '15 फसलों की बुवाई, बीज, पानी और कीट'] },
  { to: '/calendar', icon: CalendarDays, title: ['Farming calendar', 'खेती कैलेंडर'], text: ['What to do in each month', 'किस महीने क्या करें'] },
  { to: '/schemes', icon: Landmark, title: ['Government schemes', 'सरकारी योजनाएं'], text: ['Benefits, who can apply and how', 'लाभ, पात्रता और आवेदन का तरीका'] },
  { to: '/msp', icon: IndianRupee, title: ['MSP rates', 'एमएसपी दरें'], text: ['Latest support prices for rabi and kharif', 'रबी और खरीफ के नए समर्थन मूल्य'] },
  { to: '/guides', icon: BookOpen, title: ['Farming guides', 'खेती गाइड'], text: ['Soil, water, pests, dairy and selling', 'मिट्टी, पानी, कीट, डेयरी और बिक्री'] },
  { to: '/help', icon: Phone, title: ['Helplines', 'हेल्पलाइन'], text: ['Free numbers and common questions', 'मुफ्त नंबर और आम सवाल'] },
];

export function Home() {
  const { t } = useLang();
  const now = CALENDAR[new Date().getMonth()];

  return (
    <>
      <section className="bg-forest-900 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:py-16">
          <div>
            <h1 className="type-hero">
              {t(['Simple farming information for Indian farmers', 'भारतीय किसानों के लिए आसान खेती जानकारी'])}
            </h1>
            <p className="mt-4 text-lg text-sage-200">
              {t(['Crops, government schemes, MSP, soil, water and helplines, all in one place.', 'फसल, सरकारी योजना, एमएसपी, मिट्टी, पानी और हेल्पलाइन, सब एक जगह।'])}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/crops" className="rounded-lg bg-harvest-400 px-5 py-3 font-semibold text-forest-950 hover:bg-harvest-500">
                {t(['See crops', 'फसलें देखें'])}
              </Link>
              <Link to="/schemes" className="rounded-lg border border-white/40 px-5 py-3 font-semibold hover:bg-white/10">
                {t(['Find schemes', 'योजनाएं देखें'])}
              </Link>
            </div>
          </div>
          <img
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=60"
            alt={t(['Two people shaking hands in a wheat field', 'गेहूं के खेत में हाथ मिलाते दो लोग'])}
            width={900}
            height={600}
            className="aspect-[3/2] w-full rounded-xl bg-forest-800 object-cover"
          />
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-14 px-4 pt-10">
        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map(({ to, icon: Icon, title, text }) => (
            <Link key={to} to={to} className="flex items-start gap-4 rounded-xl border border-forest-900/15 bg-white p-5 hover:border-forest-600 hover:bg-sage-100">
              <Icon className="mt-0.5 h-7 w-7 shrink-0 text-forest-600" aria-hidden="true" />
              <span>
                <span className="block type-card text-forest-900">{t(title)}</span>
                <span className="mt-1 block text-forest-800">{t(text)}</span>
              </span>
            </Link>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl bg-sage-100 p-6">
            <h2 className="type-section text-forest-900">
              {t(['Farm work this month: ', 'इस महीने का काम: '])}
              {t(now.month)}
            </h2>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-lg">
              {now.work.map((item) => <li key={item[0]}>{t(item)}</li>)}
            </ul>
            <More to="/calendar" label={['See all 12 months', 'सभी 12 महीने देखें']} />
          </div>

          <div className="rounded-xl border border-forest-900/15 bg-white p-6">
            <h2 className="type-section text-forest-900">{t(['Rabi MSP 2027-28', 'रबी एमएसपी 2027-28'])}</h2>
            <dl className="mt-3 divide-y divide-forest-900/10 text-lg">
              {MSP_TABLES[0].rows.map((row) => (
                <div key={row.crop[0]} className="flex justify-between py-2">
                  <dt>{t(row.crop)}</dt>
                  <dd className="font-semibold tabular-nums">₹{row.price.toLocaleString('en-IN')}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-sm text-forest-800">{t(['Per quintal', 'प्रति क्विंटल'])}</p>
            <More to="/msp" label={['See all MSP rates', 'सभी एमएसपी दरें देखें']} />
          </div>
        </section>

        <section>
          <h2 className="type-section text-forest-900">{t(['Main government schemes', 'मुख्य सरकारी योजनाएं'])}</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {SCHEMES.slice(0, 3).map((scheme) => (
              <div key={scheme.id} className="rounded-xl border border-forest-900/15 bg-white p-5">
                <h3 className="type-card text-forest-900">{t(scheme.name)}</h3>
                <p className="mt-2">{t(scheme.benefit)}</p>
              </div>
            ))}
          </div>
          <More to="/schemes" label={['See all schemes', 'सभी योजनाएं देखें']} />
        </section>

        <section>
          <h2 className="type-section text-forest-900">{t(['Learn better farming', 'बेहतर खेती सीखें'])}</h2>
          <ul className="mt-4 divide-y divide-forest-900/10 border-y border-forest-900/10">
            {GUIDES.map((guide) => (
              <li key={guide.id}>
                <Link to={`/guides/${guide.id}`} className="flex items-center justify-between gap-4 py-4 hover:text-forest-600">
                  <span>
                    <span className="block type-card">{t(guide.title)}</span>
                    <span className="block text-forest-800">{t(guide.intro)}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl bg-forest-900 p-6 text-white">
          <h2 className="type-section">{t(['Important numbers', 'जरूरी नंबर'])}</h2>
          <div className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {HELPLINES.map((line) => (
              <a key={line.dial} href={`tel:${line.dial}`} className="block hover:underline">
                <span className="block text-sage-200">{t(line.name)}</span>
                <span className="text-xl font-semibold text-harvest-400">{line.number}</span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

function More({ to, label }: { to: string; label: Text }) {
  const { t } = useLang();
  return (
    <Link to={to} className="mt-4 inline-flex items-center gap-2 py-1 font-semibold text-forest-700 underline underline-offset-4">
      {t(label)} <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}
