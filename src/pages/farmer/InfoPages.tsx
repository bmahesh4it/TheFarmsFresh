import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ArrowRight, ExternalLink, Phone, Search } from 'lucide-react';
import { PageHeader } from '../../components/SiteLayout';
import { useLang, type Text } from '../../i18n';
import { CALENDAR, CROPS, SEASONS, type Crop, type Season } from '../../data/crops';
import { GUIDES } from '../../data/guides';
import { CHECKED_ON, FAQS, HELPLINES, LINKS, MSP_TABLES, SCHEMES } from '../../data/support';

const WRAP = 'mx-auto max-w-6xl px-4 pt-8';

const CROP_FIELDS: { key: 'sowing' | 'harvest' | 'soil' | 'seed' | 'water' | 'problems' | 'tip'; label: Text }[] = [
  { key: 'sowing', label: ['Sowing', 'बुवाई'] },
  { key: 'harvest', label: ['Harvest', 'कटाई'] },
  { key: 'soil', label: ['Soil', 'मिट्टी'] },
  { key: 'seed', label: ['Seed', 'बीज'] },
  { key: 'water', label: ['Water', 'पानी'] },
  { key: 'problems', label: ['Pests and diseases', 'कीट और रोग'] },
  { key: 'tip', label: ['Tip', 'सुझाव'] },
];

export function CropsPage() {
  const { t } = useLang();
  const [season, setSeason] = useState<Season | 'all'>('all');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const shown = CROPS.filter(
    (crop) =>
      (season === 'all' || crop.seasons.includes(season)) &&
      crop.name.some((name) => name.toLowerCase().includes(q)),
  );

  return (
    <>
      <PageHeader
        title={['Crop information', 'फसल जानकारी']}
        intro={['Choose a crop to see when to sow, how much seed to use and what to watch for.', 'फसल चुनें और बुवाई का समय, बीज की मात्रा और ध्यान रखने की बातें देखें।']}
      />
      <div className={WRAP}>
        <label className="relative block max-w-md">
          <span className="mb-1.5 block font-semibold">{t(['Search crop', 'फसल खोजें'])}</span>
          <Search className="absolute bottom-3.5 left-3.5 h-5 w-5 text-forest-700" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(['For example, wheat', 'जैसे, गेहूं'])}
            className="w-full rounded-lg border border-forest-900/30 bg-white py-3 pr-4 pl-11 text-lg"
          />
        </label>

        <div className="mt-4 flex flex-wrap gap-2">
          {(['all', 'kharif', 'rabi', 'zaid', 'long'] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={season === key}
              onClick={() => setSeason(key)}
              className={`rounded-lg border px-4 py-2.5 font-medium ${season === key ? 'border-forest-900 bg-forest-900 text-white' : 'border-forest-900/25 bg-white hover:bg-sage-100'}`}
            >
              {key === 'all' ? t(['All', 'सभी']) : t(SEASONS[key].name)}
            </button>
          ))}
        </div>
        {season !== 'all' && <p className="mt-3 text-forest-800">{t(SEASONS[season].months)}</p>}

        <div className="mt-6 grid items-start gap-3 md:grid-cols-2">
          {shown.map((crop) => <CropCard key={crop.id} crop={crop} />)}
        </div>
        {shown.length === 0 && (
          <p className="mt-6 text-lg">
            {t(['No crop found. Call 1800-180-1551 for advice on other crops.', 'फसल नहीं मिली। दूसरी फसलों की सलाह के लिए 1800-180-1551 पर कॉल करें।'])}
          </p>
        )}
      </div>
    </>
  );
}

function CropCard({ crop }: { crop: Crop }) {
  const { t } = useLang();
  return (
    <details className="group rounded-xl border border-forest-900/15 bg-white open:border-forest-600">
      <summary className="flex cursor-pointer items-center justify-between gap-3 p-4">
        <span>
          <span className="block type-card text-forest-900">{t(crop.name)}</span>
          <span className="block text-forest-800">{crop.seasons.map((s) => t(SEASONS[s].name)).join(', ')}</span>
        </span>
        <ArrowRight className="h-5 w-5 shrink-0 text-forest-700 transition-transform group-open:rotate-90" aria-hidden="true" />
      </summary>
      <dl className="space-y-3 border-t border-forest-900/10 p-4">
        {CROP_FIELDS.map(({ key, label }) => (
          <div key={key}>
            <dt className="type-label text-forest-600">{t(label)}</dt>
            <dd>{t(crop[key])}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

export function CalendarPage() {
  const { t } = useLang();
  const current = new Date().getMonth();
  return (
    <>
      <PageHeader
        title={['Farming calendar', 'खेती कैलेंडर']}
        intro={['A general guide for the northern and central plains. Dates differ in the south, the hills and coastal areas.', 'उत्तर और मध्य मैदानी क्षेत्रों के लिए सामान्य गाइड। दक्षिण, पहाड़ी और तटीय क्षेत्रों में समय अलग होता है।']}
      />
      <ol className={`${WRAP} grid gap-4 md:grid-cols-2 lg:grid-cols-3`}>
        {CALENDAR.map((entry, i) => (
          <li key={entry.month[0]} className={`rounded-xl border p-5 ${i === current ? 'border-harvest-500 bg-harvest-400/15' : 'border-forest-900/15 bg-white'}`}>
            <h2 className="type-card text-forest-900">
              {t(entry.month)}
              {i === current && <span className="ml-2 type-label">({t(['this month', 'यह महीना'])})</span>}
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {entry.work.map((item) => <li key={item[0]}>{t(item)}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </>
  );
}

export function SchemesPage() {
  const { t } = useLang();
  return (
    <>
      <PageHeader
        title={['Government schemes', 'सरकारी योजनाएं']}
        intro={['Main central government schemes for farmers. Your state may offer more.', 'किसानों के लिए केंद्र सरकार की मुख्य योजनाएं। आपके राज्य में और भी हो सकती हैं।']}
      />
      <div className={WRAP}>
        <div className="flex gap-3 rounded-xl border border-harvest-500 bg-harvest-400/15 p-4">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>{t(['Never share your OTP or PIN with anyone, and do not pay an agent who promises approval.', 'OTP या PIN किसी को न बताएं, और मंजूरी का वादा करने वाले एजेंट को पैसे न दें।'])}</p>
        </div>
        <p className="mt-4 text-forest-800">{t(['Last checked: ', 'अंतिम जांच: '])}{t(CHECKED_ON)}</p>

        <div className="mt-4 grid gap-5 lg:grid-cols-2">
          {SCHEMES.map((scheme) => (
            <article key={scheme.id} className="flex flex-col rounded-xl border border-forest-900/15 bg-white p-5">
              <p className="type-label text-forest-600">{t(scheme.purpose)}</p>
              <h2 className="mt-1 type-card text-forest-900">{t(scheme.name)}</h2>
              <dl className="mt-3 space-y-3">
                <div><dt className="type-label text-forest-600">{t(['Benefit', 'लाभ'])}</dt><dd>{t(scheme.benefit)}</dd></div>
                <div><dt className="type-label text-forest-600">{t(['Who can apply', 'कौन आवेदन करे'])}</dt><dd>{t(scheme.who)}</dd></div>
                <div><dt className="type-label text-forest-600">{t(['How to apply', 'कैसे आवेदन करें'])}</dt><dd>{t(scheme.apply)}</dd></div>
              </dl>
              {scheme.warning && <p className="mt-4 rounded-lg bg-harvest-400/20 p-3 font-medium">{t(scheme.warning)}</p>}
              <div className="mt-auto pt-4"><OutLink url={scheme.url} label={['Official information', 'आधिकारिक जानकारी']} /></div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}

export function MspPage() {
  const { t } = useLang();
  const money = (n: number) => `₹${n.toLocaleString('en-IN')}`;
  return (
    <>
      <PageHeader
        title={['MSP rates', 'एमएसपी दरें']}
        intro={['Minimum Support Price announced by the central government, in rupees per quintal (100 kg).', 'केंद्र सरकार द्वारा घोषित न्यूनतम समर्थन मूल्य, रुपये प्रति क्विंटल (100 किलो)।']}
      />
      <div className={`${WRAP} grid items-start gap-8 lg:grid-cols-2`}>
        {MSP_TABLES.map((table) => (
          <section key={table.id}>
            <h2 className="type-section text-forest-900">{t(table.title)}</h2>
            <p className="mt-1 text-forest-800">{t(table.note)}</p>
            <table className="mt-4 w-full border-collapse bg-white text-left">
              <thead className="bg-forest-900 text-white">
                <tr>
                  <th scope="col" className="p-3">{t(['Crop', 'फसल'])}</th>
                  <th scope="col" className="p-3 text-right">{t(['MSP', 'एमएसपी'])}</th>
                  <th scope="col" className="p-3 text-right">{t(['Increase', 'बढ़ोतरी'])}</th>
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row) => (
                  <tr key={row.crop[0]} className="border-b border-forest-900/10">
                    <th scope="row" className="p-3 font-medium">{t(row.crop)}</th>
                    <td className="p-3 text-right text-lg font-semibold tabular-nums">{money(row.price)}</td>
                    <td className="p-3 text-right tabular-nums">+{money(row.price - row.previous)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-3"><OutLink url={table.source} label={['Source: Press Information Bureau', 'स्रोत: पत्र सूचना कार्यालय (PIB)']} /></div>
          </section>
        ))}
        <p className="rounded-xl bg-sage-100 p-5 lg:col-span-2">
          {t(['MSP is not the same as today’s mandi price. Government buying depends on your state, the crop, open centres and quality limits. Sugarcane has a separate price called FRP. Jute and copra are not listed here.', 'एमएसपी आज का मंडी भाव नहीं है। सरकारी खरीद राज्य, फसल, खुले केंद्र और गुणवत्ता नियमों पर निर्भर है। गन्ने का अलग मूल्य (FRP) होता है। जूट और खोपरा यहां शामिल नहीं हैं।'])}
        </p>
      </div>
    </>
  );
}

export function GuidesPage() {
  const { t } = useLang();
  return (
    <>
      <PageHeader title={['Farming guides', 'खेती गाइड']} intro={['Short, practical advice you can use in the field.', 'खेत में काम आने वाली छोटी और व्यावहारिक सलाह।']} />
      <div className={`${WRAP} grid gap-4 md:grid-cols-2`}>
        {GUIDES.map((guide) => (
          <Link key={guide.id} to={`/guides/${guide.id}`} className="rounded-xl border border-forest-900/15 bg-white p-6 hover:border-forest-600 hover:bg-sage-100">
            <h2 className="type-card text-forest-900">{t(guide.title)}</h2>
            <p className="mt-2">{t(guide.intro)}</p>
            <p className="mt-3 text-forest-800">{guide.sections.map((s) => t(s.heading)).join(' · ')}</p>
          </Link>
        ))}
      </div>
    </>
  );
}

export function GuidePage() {
  const { t } = useLang();
  const { id } = useParams();
  const guide = GUIDES.find((g) => g.id === id);
  if (!guide) return <NotFoundPage />;
  return (
    <>
      <PageHeader title={guide.title} intro={guide.intro} />
      <div className={`${WRAP} max-w-3xl`}>
        <Link to="/guides" className="inline-flex items-center gap-2 py-1 font-semibold text-forest-700 underline underline-offset-4">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {t(['All guides', 'सभी गाइड'])}
        </Link>
        {guide.sections.map((section) => (
          <section key={section.heading[0]} className="mt-8">
            <h2 className="type-section text-forest-900">{t(section.heading)}</h2>
            <ul className="mt-3 list-disc space-y-2.5 pl-6 text-lg">
              {section.points.map((point) => <li key={point[0]}>{t(point)}</li>)}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

export function HelpPage() {
  const { t } = useLang();
  return (
    <>
      <PageHeader title={['Help and helplines', 'मदद और हेल्पलाइन']} intro={['Tap a number to call.', 'कॉल करने के लिए नंबर दबाएं।']} />
      <div className={`${WRAP} space-y-12`}>
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HELPLINES.map((line) => (
            <a key={line.dial} href={`tel:${line.dial}`} className="rounded-xl border border-forest-900/15 bg-white p-5 hover:border-forest-600 hover:bg-sage-100">
              <span className="font-semibold">{t(line.name)}</span>
              <span className="mt-1 flex items-center gap-2 text-2xl font-semibold text-forest-700">
                <Phone className="h-5 w-5" aria-hidden="true" /> {line.number}
              </span>
              <span className="mt-2 block">{t(line.detail)}</span>
            </a>
          ))}
        </section>

        <section>
          <h2 className="type-section text-forest-900">{t(['Common questions', 'आम सवाल'])}</h2>
          <div className="mt-4 divide-y divide-forest-900/15 border-y border-forest-900/15">
            {FAQS.map((faq) => (
              <details key={faq.q[0]} className="py-4">
                <summary className="cursor-pointer text-lg font-semibold">{t(faq.q)}</summary>
                <p className="mt-2 max-w-3xl text-lg">{t(faq.a)}</p>
              </details>
            ))}
          </div>
        </section>

        <section>
          <h2 className="type-section text-forest-900">{t(['Useful official websites', 'उपयोगी सरकारी वेबसाइट'])}</h2>
          <ul className="mt-3 space-y-2">
            {LINKS.map((link) => <li key={link.url}><OutLink url={link.url} label={link.name} /></li>)}
          </ul>
        </section>
      </div>
    </>
  );
}

export function NotFoundPage() {
  const { t } = useLang();
  return (
    <div className="mx-auto max-w-3xl px-4 py-20">
      <h1 className="type-page text-forest-900">{t(['Page not found', 'पेज नहीं मिला'])}</h1>
      <Link to="/" className="mt-4 inline-block py-1 font-semibold text-forest-700 underline underline-offset-4">
        {t(['Go to home page', 'होम पेज पर जाएं'])}
      </Link>
    </div>
  );
}

function OutLink({ url, label }: { url: string; label: Text }) {
  const { t } = useLang();
  return (
    <a href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 py-1 font-semibold text-forest-700 underline underline-offset-4">
      {t(label)} <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  );
}
