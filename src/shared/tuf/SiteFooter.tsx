import React from 'react'
import { Link, useInRouterContext } from 'react-router-dom'
import { Download, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'

import { Logo } from './Logo'
import { Subscribe } from './Subscribe'
import { buildPath, CONTACT, SITEMAP, STATES, type Navigate, type PageKey, type Topic } from './site'

export function SiteFooter({ onNavigate }: { onNavigate?: Navigate }) {
  const inRouter = useInRouterContext()

  const FooterNav = ({
    page,
    opts,
    children,
  }: {
    page: PageKey
    opts?: { topic?: Topic }
    children: React.ReactNode
  }) => {
    const cls = 'tuf-link min-h-9 t-small text-navy-300 transition-colors duration-200 hover:text-white'
    if (inRouter) {
      return (
        <Link to={buildPath(page, opts)} className={cls}>
          {children}
        </Link>
      )
    }
    return (
      <button onClick={() => onNavigate?.(page, opts)} className={cls}>
        {children}
      </button>
    )
  }

  return (
    <footer className="bg-navy text-white">
      {/* Subscribe */}
      <div className="border-b border-navy-800">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-xl">
            <h2 className="t-h2">One email a quarter. Real stories, real numbers.</h2>
            <p className="mt-3 measure t-body text-navy-300">
              See where donations went, which outreaches are coming up and how families are doing. No spam; unsubscribe in one click.
            </p>
          </div>
          <Subscribe dark />
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo chip className="h-11" />
          <p className="mt-5 max-w-xs t-small text-navy-300">
            Supporting children with special needs, their families and older citizens across{' '}
            {STATES.join(', ').replace(/, (?=[^,]*$)/, ' and ')} States, Nigeria.
          </p>
          <p className="mt-5 flex items-start gap-2.5 t-small text-white">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden />
            <span>
              Registered non-profit
              <br />
              <span className="text-navy-300">Reg. no. {CONTACT.regNo}</span>
            </span>
          </p>
        </div>

        <nav aria-label="Footer">
          <h3 className="t-h4 text-white">Explore</h3>
          <ul className="mt-4 space-y-1">
            {SITEMAP.map((s) => (
              <li key={s.key}>
                <FooterNav page={s.key}>{s.label}</FooterNav>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="t-h4 text-white">Get involved</h3>
          <ul className="mt-4 space-y-1">
            <li><FooterNav page="donate">Donate</FooterNav></li>
            <li><FooterNav page="contact" opts={{ topic: 'volunteer' }}>Volunteer</FooterNav></li>
            <li><FooterNav page="contact" opts={{ topic: 'partner' }}>Partner with us</FooterNav></li>
            <li><FooterNav page="contact" opts={{ topic: 'support' }}>Get support for your child</FooterNav></li>
            <li>
              {inRouter ? (
                <Link
                  to="/about#accountability"
                  className="tuf-link min-h-9 t-small text-navy-300 transition-colors duration-200 hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden /> Annual report [year] (PDF)
                </Link>
              ) : (
                <button
                  onClick={() => onNavigate?.('about')}
                  className="tuf-link min-h-9 t-small text-navy-300 transition-colors duration-200 hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden /> Annual report [year] (PDF)
                </button>
              )}
            </li>
          </ul>
        </div>

        <address className="not-italic">
          <h3 className="t-h4 text-white">Contact</h3>
          <ul className="mt-4 space-y-3 t-small text-navy-300">
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-navy-300" aria-hidden />
              <a href={`mailto:${CONTACT.email}`} className="tuf-link hover:text-white">{CONTACT.email}</a>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-navy-300" aria-hidden />
              <span>{CONTACT.phone}</span>
            </li>
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-navy-300" aria-hidden />
              <span>{CONTACT.address}</span>
            </li>
          </ul>
          <p className="mt-4 t-caption text-navy-300">We reply within 2 working days.</p>
        </address>
      </div>

      <div className="border-t border-navy-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 t-caption text-navy-300 sm:flex-row sm:justify-between sm:px-8">
          <p>© [year] Tosin Umoren Foundation. All rights reserved.</p>
          <p>Outreaches in Lagos, Oyo, Osun and Ekiti States.</p>
        </div>
      </div>
    </footer>
  )
}
