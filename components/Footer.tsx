'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SmartImage } from '@/components/SmartImage';
import { contact } from '@/data/content';
import { IMAGES } from '@/data/images';

function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.888 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.952 3.71 1.453 5.711 1.454h.005c6.554 0 11.89-5.336 11.893-11.893a11.82 11.82 0 00-3.48-8.414z" />
    </svg>
  );
}

function InstagramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

const linkGroups = [
  {
    title: 'Products',
    links: [
      { label: 'Solar power plants', href: '/products/solar-power' },
      { label: 'Battery storage (ESS)', href: '/products/energy-storage' },
      { label: 'EV fast chargers', href: '/products/ev-charging' },
      { label: 'All products', href: '/products' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Homeowners', href: '/solutions/home-owners' },
      { label: 'Business owners', href: '/solutions/business-owners' },
      { label: 'Solar and storage', href: '/solutions/solar-storage' },
      { label: 'Solar water pumping', href: '/solutions/solar-water-pumping' },
      { label: 'Smart microgrid', href: '/solutions/smart-microgrid' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Sunloop', href: '/company' },
      { label: 'AI Portal', href: '/ai-portal' },
      { label: 'Datasheets', href: '/resources/datasheets' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

const locations = [
  { title: 'Corporate office', address: contact.office.address, mapUrl: contact.office.mapUrl },
  { title: 'Factory and works', address: contact.factory.address, mapUrl: contact.factory.mapUrl },
];

const socialLinks = [
  { label: 'WhatsApp', href: contact.whatsappUrl, Icon: WhatsAppIcon },
  { label: 'Instagram', href: contact.instagramUrl, Icon: InstagramIcon },
];

const heading = 'mb-4 text-base font-semibold text-white';
const outlineButton =
  'inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm border border-white/30 px-6 text-base font-semibold text-white transition-colors hover:border-white hover:bg-white/10';

export function Footer() {
  return (
    <footer id="site-footer" className="bg-[#262626] font-sans text-white/70">
      <div className="container">
        {/* Brand and direct contact */}
        <div className="grid gap-12 py-14 lg:grid-cols-[1fr_auto] lg:gap-16 lg:py-20">
          <div>
            <Link href="/" className="inline-block" aria-label="Sunloop Energy home">
              <SmartImage src={IMAGES.logoLight} alt="Sunloop Energy" sizes="200px" className="h-14 w-auto object-contain lg:h-16" />
            </Link>
            <p className="mt-6 max-w-md text-base leading-relaxed">
              Solar power plants, battery energy storage and EV fast chargers, engineered in Tamil Nadu and connected through the Sunloop AI Portal.
            </p>
            <p className="mt-4 text-sm">ISO 9001:2015 and CE certified</p>
          </div>

          <div className="lg:justify-self-end">
            <p className="text-base">Talk to our engineering team</p>
            <a
              href={`tel:${contact.phoneRaw}`}
              className="mt-1 block w-fit text-3xl font-semibold tracking-tight text-white hover:text-brand-primary sm:text-4xl lg:text-5xl"
            >
              {contact.phone}
            </a>
            <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-base">
              <a href={`mailto:${contact.email}`} className="text-white">
                <span className="link-line">{contact.email}</span>
              </a>
              <span>Mon to Sat, 9:00 AM – 7:00 PM IST</span>
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="soft-btn !min-h-[48px] !text-base">
                Request a consultation
              </Link>
              <a
                href={`${contact.whatsappUrl}?text=${encodeURIComponent("Hi, I'd like to discuss a project with Sunloop Energy.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className={outlineButton}
              >
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Site links and addresses */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/15 py-12 md:grid-cols-3 lg:py-16 xl:grid-cols-12 xl:gap-x-8">
          {linkGroups.map((group) => (
            <nav key={group.title} aria-label={group.title} className="xl:col-span-2">
              <p className={heading}>{group.title}</p>
              <ul className="space-y-1 text-base">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-block py-1 hover:text-white">
                      <span className="link-line">{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 grid gap-8 sm:grid-cols-2 md:col-span-3 xl:col-span-6 xl:pl-8">
            {locations.map((location) => (
              <address key={location.title} className="text-base not-italic leading-relaxed">
                <p className={heading}>{location.title}</p>
                <p className="max-w-[16rem]">{location.address}</p>
                <a
                  href={location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Get directions to the ${location.title.toLowerCase()}`}
                  className="mt-3 inline-flex items-center gap-1.5 py-1 font-semibold text-white"
                >
                  <span className="link-line">Get directions</span>
                  <ArrowUpRight className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                </a>
              </address>
            ))}
          </div>
        </div>

        {/* Legal. The floating assistant hides while the footer is on screen, so no space is reserved for it. */}
        <div className="flex flex-col gap-5 border-t border-white/15 py-6 text-sm lg:flex-row lg:items-center lg:justify-between lg:py-8">
          <div className="flex flex-col gap-1">
            <p>© 2026 Sunloop Energy Limited. All rights reserved.</p>
            <p>
              Website by{' '}
              <a href="https://www.akwebflairtechnologies.in/" target="_blank" rel="noopener noreferrer" className="text-white">
                <span className="link-line">AK Webflair Technologies</span>
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/privacy" className="py-1 hover:text-white">Privacy policy</Link>
            <Link href="/terms" className="py-1 hover:text-white">Terms and conditions</Link>
            <ul className="flex gap-2">
              {socialLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Sunloop Energy on ${label}`}
                    className="flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 text-white transition-colors hover:border-white hover:bg-white/10"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
