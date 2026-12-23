import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Check, LayoutDashboard, Mail, Sprout } from 'lucide-react';
import type { SiteContent } from '../types/cms';

interface NewsletterFooterProps {
  content: SiteContent;
}

export function NewsletterFooter({ content }: NewsletterFooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  }

  return (
    <footer className="bg-[#0d2118] text-[#faf8f4]">
      <div id="newsletter" className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-[#143628] p-8 sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#dfa244] uppercase">
                <Mail className="h-4 w-4" />
                Weekly Harvest Dispatch
              </span>
              <h2 className="font-editorial mt-3 text-2xl font-semibold text-white sm:text-3xl">
                {content.newsletterHeading}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#d8e5dc]">
                {content.newsletterSubheading}
              </p>
            </div>

            <div className="lg:col-span-5">
              {subscribed ? (
                <div className="flex items-center gap-3 rounded-2xl border border-[#2f7556] bg-[#0d2118]/70 px-5 py-4 text-sm text-[#d8e5dc]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2f7556] text-white">
                    <Check className="h-4 w-4" />
                  </span>
                  <span>
                    Welcome to the Harvest Dispatch. Your first seasonal guide arrives Sunday.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-label="Email address"
                    className="flex-1 rounded-full border border-white/20 bg-[#0d2118]/60 px-5 py-3 text-sm text-white placeholder:text-[#d8e5dc]/50 focus:border-[#dfa244] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-[#dfa244] px-6 py-3 text-sm font-semibold text-[#0d2118] transition-colors hover:bg-[#e8b35d]"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#143628]">
                <Sprout className="h-5 w-5 text-[#dfa244]" />
              </div>
              <span className="font-editorial text-lg font-bold text-white">
                {content.brandName}
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#d8e5dc]/75">
              {content.tagline} Fresh food. Sustainable farming. Better living. An editorial
              agriculture and fresh-food portal built for growers and conscious eaters.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-widest text-[#dfa244] uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#d8e5dc]/80">
              <li>
                <Link to="/categories" className="hover:text-white">
                  Fresh Food Categories
                </Link>
              </li>
              <li>
                <Link to="/agriculture" className="hover:text-white">
                  Agriculture Information Hub
                </Link>
              </li>
              <li>
                <Link to="/articles" className="hover:text-white">
                  Fresh Food Journal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-widest text-[#dfa244] uppercase">
              Content Management
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#d8e5dc]/80">
              <li>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 text-[#dfa244] hover:underline"
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  Open CMS View
                </Link>
              </li>
              <li className="text-xs text-[#d8e5dc]/55">
                Last updated:{' '}
                {new Date(content.updatedAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#d8e5dc]/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {content.brandName} ({content.domain}). All rights
            reserved.
          </p>
          <p>From Farm to Fresh Living.</p>
        </div>
      </div>
    </footer>
  );
}
