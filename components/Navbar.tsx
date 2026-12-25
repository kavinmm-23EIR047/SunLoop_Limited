'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Bot, ChevronDown, ChevronLeft, ChevronRight, Mail, Menu, Phone, X } from 'lucide-react';
import { SmartImage } from '@/components/SmartImage';
import { contact } from '@/data/content';
import { IMAGES } from '@/data/images';
import { products } from '@/data/products';
import { solutionCards } from '@/data/solutionCards';

type MenuId = 'solutions' | 'products';
type MenuLink = { title: string; mobileTitle?: string; href: string; image: string; detail: string; specs?: string };
type Menu = { label: string; allLabel: string; mobileAllLabel: string; href: string; links: MenuLink[] };

const solutionTitles = [
  'Solar PV Solution',
  'Solar & Storage Solution',
  'Solar + Storage + EV Charging',
  'Solar Water Pumping',
  'Smart Microgrid Solution',
];

const productTagline = (id: string) => products.find((product) => product.id === id)?.tagline ?? '';

const menus: Record<MenuId, Menu> = {
  solutions: {
    label: 'Solutions',
    allLabel: 'All Solutions',
    mobileAllLabel: 'View all solutions',
    href: '/solutions',
    links: solutionCards.map((card, index) => ({
      title: solutionTitles[index],
      href: card.href,
      image: card.image,
      detail: card.description,
    })),
  },
  products: {
    label: 'Products',
    allLabel: 'All Products',
    mobileAllLabel: 'All Products',
    href: '/products',
    links: [
      {
        title: 'Lithium Battery Storage',
        href: '/products/energy-storage',
        image: IMAGES.indiaEnergyStorage,
        detail: productTagline('lithium'),
        specs: '5 kWh – 500 kWh+',
      },
      {
        title: 'EV Fast Chargers',
        mobileTitle: 'EV Charging Stations',
        href: '/products/ev-charging',
        image: IMAGES.indiaEvCharging,
        detail: productTagline('ev'),
        specs: '7.4 kW – 240 kW',
      },
      {
        title: 'Solar Power Plants',
        href: '/products/solar-power',
        image: IMAGES.indiaSolarPowerPlant,
        detail: productTagline('solar'),
        specs: '3 kW – MW+ Scale',
      },
    ],
  },
};

const mainLinks = [
  { label: 'Home Owners', href: '/solutions/home-owners' },
  { label: 'Business Owners', href: '/solutions/business-owners' },
  { label: 'AI Portal', href: '/ai-portal', icon: Bot },
  { label: 'Company', href: '/company' },
];

const utilityLinks = [
  { label: 'Downloads', href: '/resources/datasheets' },
];

const mobileRow = 'flex min-h-[3.25rem] w-full items-center justify-between gap-4 text-left text-lg font-medium text-brand-ink transition-colors active:text-brand-primary';
const mobileSmallRow = 'flex min-h-[2.75rem] w-full items-center justify-between gap-4 text-base text-brand-ink transition-colors active:text-brand-primary';
/** Moves keyboard focus into the submenu without nudging the page behind it. */
const focusQuietly = (element: HTMLElement | null) => element?.focus({ preventScroll: true });
const mobileSlide = { duration: 0.24, ease: [0.2, 0.7, 0.2, 1] };

const navItem = 'relative flex h-full items-center gap-1.5 whitespace-nowrap transition-colors hover:text-brand-primary';
const activeBar = 'after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-brand-primary';

function MegaMenu({ menu, onNavigate }: { menu: Menu; onNavigate: () => void }) {
  const [active, setActive] = useState(0);
  const current = menu.links[active];

  return (
    <div className="container grid grid-cols-12 gap-10 py-10">
      <div className="col-span-3 flex flex-col items-start justify-between">
        <p className="text-3xl font-semibold tracking-tight text-brand-ink">{menu.label}</p>
        <Link href={menu.href} onClick={onNavigate} className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-primary">
          <span className="link-line">{menu.allLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>

      <ul className="col-span-5 border-t border-brand-border">
        {menu.links.map((link, index) => (
          <li key={link.href} className="border-b border-brand-border">
            <Link
              href={link.href}
              onClick={onNavigate}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className={`flex min-h-[3.5rem] items-center justify-between gap-4 py-3 text-base font-medium transition-[padding,color] duration-200 ${
                index === active ? 'pl-3 text-brand-primary' : 'text-brand-ink'
              }`}
            >
              {link.title}
              {link.specs && <span className="text-sm font-normal text-brand-slate">{link.specs}</span>}
            </Link>
          </li>
        ))}
      </ul>

      <div className="col-span-4">
        <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
          {menu.links.map((link, index) => (
            <SmartImage
              key={link.href}
              src={link.image}
              alt=""
              sizes="420px"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${index === active ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </div>
        <p className="mt-4 min-h-[3rem] text-sm leading-relaxed text-brand-slate">{current.detail}</p>
      </div>
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuId | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedByHover = useRef(false);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenMenu(null), 180);
  };
  const openOnHover = (id: MenuId) => {
    cancelClose();
    openedByHover.current = true;
    setOpenMenu(id);
  };
  const toggle = (id: MenuId) => {
    // A mouse click straight after hovering should not close the menu it just opened.
    if (openMenu === id && openedByHover.current) {
      openedByHover.current = false;
      return;
    }
    openedByHover.current = false;
    setOpenMenu(openMenu === id ? null : id);
  };

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpenMenu(null);
      setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      cancelClose();
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      setMobileSection(null);
      return;
    }
    // Lock <html>, not <body>: locking body turns it into its own scroll area, which
    // un-sticks this header and opens the menu off screen once the page is scrolled.
    const root = document.documentElement;
    const desktop = window.matchMedia('(min-width: 1280px)');
    const closeOnDesktop = () => desktop.matches && setMobileOpen(false);
    root.style.overflow = 'hidden';
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      root.style.overflow = '';
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [mobileOpen]);

  const isMenuActive = (id: MenuId) => menus[id].links.some((link) => link.href === pathname) || pathname === menus[id].href;

  return (
    <header
      id="site-header"
      className="sticky top-0 z-[60] w-full border-b border-brand-border bg-white xl:-top-10"
      onMouseLeave={scheduleClose}
      onBlur={(event) => {
        if (openMenu && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) setOpenMenu(null);
      }}
    >
      {/* Utility bar: scrolls away, leaving the main bar pinned */}
      <div className="hidden h-10 border-b border-brand-border bg-brand-bg-warm text-sm text-brand-slate xl:block">
        <div className="container flex h-full items-center justify-between">
          <div className="flex items-center gap-6">
            <a href={`tel:${contact.phoneRaw}`} className="flex items-center gap-2 hover:text-brand-primary">
              <Phone className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" /> {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:text-brand-primary">
              <Mail className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" /> {contact.email}
            </a>
          </div>
          <nav aria-label="Resources" className="flex items-center gap-6">
            {utilityLinks.map((link) => (
              <Link key={link.href} href={link.href} className={`hover:text-brand-primary ${pathname === link.href ? 'font-semibold text-brand-primary' : ''}`}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div className="container flex h-16 items-center justify-between gap-8 xl:h-[4.5rem]">
        <Link href="/" className="shrink-0" aria-label="Sunloop Energy — Home">
          <SmartImage src={IMAGES.logo} alt="Sunloop Energy" priority sizes="160px" className="h-9 w-auto object-contain sm:h-10" />
        </Link>

        <nav aria-label="Main navigation" className="hidden h-full items-center gap-6 whitespace-nowrap text-base font-medium text-brand-ink xl:flex min-[1440px]:gap-8">
          <Link href="/" onMouseEnter={scheduleClose} className={`${navItem} ${pathname === '/' ? activeBar : ''}`}>
            Home
          </Link>
          {(Object.keys(menus) as MenuId[]).map((id) => (
            <button
              key={id}
              type="button"
              onMouseEnter={() => openOnHover(id)}
              onClick={() => toggle(id)}
              aria-expanded={openMenu === id}
              aria-controls="mega-menu"
              className={`${navItem} ${openMenu === id ? `text-brand-primary ${activeBar}` : isMenuActive(id) ? activeBar : ''}`}
            >
              {menus[id].label}
              <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${openMenu === id ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
          ))}
          {mainLinks.map(({ label, href, icon: Icon }) => (
            <Link key={href} href={href} onMouseEnter={scheduleClose} className={`${navItem} ${pathname === href ? activeBar : ''}`}>
              {Icon && <Icon className="h-4 w-4 text-brand-primary" aria-hidden="true" />}
              {label}
            </Link>
          ))}
          <Link href="/contact" className="soft-btn">
            Get a Quote <ArrowUpRight aria-hidden="true" />
          </Link>
        </nav>

        <button
          type="button"
          className="-mr-2 grid h-11 w-11 shrink-0 place-items-center text-brand-ink xl:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Desktop mega menu */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            id="mega-menu"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.24, ease: [0.2, 0.7, 0.2, 1] }}
            onMouseEnter={cancelClose}
            className="absolute inset-x-0 top-full hidden border-b border-brand-border bg-white xl:block"
          >
            <MegaMenu key={openMenu} menu={menus[openMenu]} onNavigate={() => setOpenMenu(null)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile and tablet navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto overflow-x-hidden overscroll-contain bg-white xl:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileSection ? (
                /* Second level: links inside Solutions or Products */
                <motion.div
                  key={mobileSection}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 40, transition: { duration: 0.12 } }}
                  transition={mobileSlide}
                  className="container pb-10 pt-4"
                >
                  <button type="button" ref={focusQuietly} onClick={() => setMobileSection(null)} className="-ml-1.5 flex min-h-[2.75rem] items-center gap-1.5 pr-4 text-base text-brand-slate">
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" /> Back
                  </button>
                  <p className="mb-2 mt-4 text-2xl font-semibold text-brand-ink">{menus[mobileSection].label}</p>
                  <ul>
                    {menus[mobileSection].links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} onClick={() => setMobileOpen(false)} className={mobileRow}>
                          {link.mobileTitle ?? link.title}
                          {link.specs && <span className="shrink-0 text-sm font-normal text-brand-slate">{link.specs}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href={menus[mobileSection].href} onClick={() => setMobileOpen(false)} className="mt-4 inline-flex min-h-[2.75rem] items-center gap-2 text-base font-semibold text-brand-primary">
                    {menus[mobileSection].mobileAllLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </motion.div>
              ) : (
                <motion.div
                  key="main"
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40, transition: { duration: 0.12 } }}
                  transition={mobileSlide}
                  className="flex min-h-full flex-col"
                >
                  <ul className="container pb-8 pt-6">
                    <li>
                      <Link href="/" onClick={() => setMobileOpen(false)} aria-current={pathname === '/' ? 'page' : undefined} className={`${mobileRow} ${pathname === '/' ? '!text-brand-primary' : ''}`}>
                        Home
                      </Link>
                    </li>
                    {(Object.keys(menus) as MenuId[]).map((id) => (
                      <li key={id}>
                        <button type="button" onClick={() => setMobileSection(id)} className={`${mobileRow} ${isMenuActive(id) ? '!text-brand-primary' : ''}`}>
                          {menus[id].label}
                          <ChevronRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                    {mainLinks.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} onClick={() => setMobileOpen(false)} aria-current={pathname === link.href ? 'page' : undefined} className={`${mobileRow} ${pathname === link.href ? '!text-brand-primary' : ''}`}>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <div className="flex-1 bg-[#F6F7F9]">
                    <div className="container pb-8 pt-6">
                      {utilityLinks.map((link) => (
                        <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className={mobileSmallRow}>
                          {link.label}
                        </Link>
                      ))}
                      <a href={`tel:${contact.phoneRaw}`} className={mobileSmallRow}>
                        Call us <span className="text-brand-slate">{contact.phone}</span>
                      </a>
                      <a href={`mailto:${contact.email}`} className={mobileSmallRow}>
                        Email <span className="min-w-0 truncate text-brand-slate">{contact.email}</span>
                      </a>
                      <Link href="/contact" onClick={() => setMobileOpen(false)} className="soft-btn mt-5 w-full !min-h-[3.25rem] !text-base">
                        Get a Quote
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
