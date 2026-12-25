'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getImageProps } from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BatteryCharging, Cpu, Pause, Play, Sun, Zap } from 'lucide-react';
import { SmartImage, getImageMeta } from '@/components/SmartImage';
import { IMAGES } from '@/data/images';
import { CountUp } from './CountUp';
import { SectionHeader } from './UI';

const SLIDE_SECONDS = 6.5;

const heroSlides = [
  {
    image: IMAGES.solarHeroBg,
    alt: 'Sunloop solar carport, energy storage and EV charging hub',
    label: 'Solar / Storage / EV charging',
    tag: '10+ years in clean energy',
    title: 'Solar for',
    accent: 'homes and businesses.',
    desc: 'Rooftop and ground-mounted systems, planned around your site and the power you use.',
    cta: { label: 'Explore Solutions', href: '/solutions' },
  },
  {
    image: IMAGES.indiaSolarStorageEvHero,
    alt: 'Integrated solar, battery storage and EV charging installation',
    label: 'Integrated energy systems',
    tag: 'Solar, storage and EV charging together',
    title: 'One system for',
    accent: 'your whole site.',
    desc: 'Generate, store and use your own power, with equipment designed to work together.',
    cta: { label: 'See Integrated Systems', href: '/solutions/solar-storage-ev-charging' },
  },
  {
    image: IMAGES.indiaHeroEssBanner,
    alt: 'Commercial solar installation with battery energy storage',
    label: 'Solar + battery storage',
    tag: 'Battery energy storage',
    title: 'Store solar for',
    accent: 'when you need it.',
    desc: 'Battery storage from 5 kWh to 500+ kWh for backup power and lower peak demand.',
    cta: { label: 'Explore Battery Storage', href: '/products/energy-storage' },
  },
  {
    image: IMAGES.indiaHeroEvBanner,
    alt: 'EV charging infrastructure powered by clean energy',
    label: 'Clean EV charging',
    tag: 'AC and DC EV chargers',
    title: 'Charge vehicles with',
    accent: 'clean energy.',
    desc: 'Chargers from 7.4 kW to 240 kW for homes, workplaces, public sites and fleets.',
    cta: { label: 'Explore EV Chargers', href: '/products/ev-charging' },
  },
];

const features = [
  {
    icon: Sun,
    title: 'Smart Solar Solutions',
    desc: 'Rooftop and ground-mounted solar for homes, businesses and larger projects.',
    href: '/products/solar-power',
    badge: 'Solar PV',
    image: IMAGES.indiaSolarPowerPlant,
  },
  {
    icon: BatteryCharging,
    title: 'Energy Storage Systems',
    desc: 'Battery storage for backup power, solar energy and site demand management.',
    href: '/products/energy-storage',
    badge: 'LiFePO4 ESS',
    image: IMAGES.indiaHeroEssBanner,
  },
  {
    icon: Zap,
    title: 'EV Charging Infrastructure',
    desc: 'Fast AC and DC charging solutions (7.4 kW to 240 kW) for residential and commercial fleets.',
    href: '/products/ev-charging',
    badge: 'OCPP 1.6J',
    image: IMAGES.indiaHeroEvBanner,
  },
  {
    icon: Cpu,
    title: 'AI Energy Management',
    desc: 'AI-powered monitoring, remote optimization and peak-shaving control with real-time analytics.',
    href: '/ai-portal',
    badge: 'Cloud AI',
    image: IMAGES.indiaHeroAiBanner,
  },
];

const stats = [
  { end: 500, suffix: '+', label: 'Sites Deployed', color: 'text-brand-primary' },
  { end: 10, suffix: '+ Yrs', label: 'Industry Leadership', color: 'text-slate-900' },
  { end: 24, suffix: '/7', label: 'AI Monitoring', color: 'text-emerald-600' },
];

/** First slide: phones get the portrait crop, everything else the wide photo. */
function OpeningPicture({ alt, className }: { alt: string; className: string }) {
  const wide = getImageMeta(IMAGES.solarHeroBg);
  const tall = getImageMeta(IMAGES.solarHeroBgMobile);
  if (!wide || !tall) return <SmartImage src={IMAGES.solarHeroBg} alt={alt} priority sizes="100vw" className={className} />;

  const shared = { alt, sizes: '100vw', quality: 80, priority: true } as const;
  const { props } = getImageProps({ ...shared, src: wide.src, width: wide.width, height: wide.height });
  const { props: mobile } = getImageProps({ ...shared, src: tall.src, width: tall.width, height: tall.height });

  return (
    <picture>
      <source media="(max-width: 768px)" srcSet={mobile.srcSet} sizes="100vw" />
      <img {...props} alt={alt} className={className} />
    </picture>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [held, setHeld] = useState(false);
  const [loadRest, setLoadRest] = useState(false);
  const paused = stopped || held;

  // The other slides wait until the opening photo has had the connection to itself.
  useEffect(() => {
    const timer = window.setTimeout(() => setLoadRest(true), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  const showSlide = (index: number) => {
    if (index === active) return;
    setLoadRest(true);
    setPrevious(active);
    setActive(index);
  };

  return (
    <section
      className="relative flex h-[calc(100svh-4rem)] max-h-[54rem] min-h-[34rem] w-full flex-col overflow-hidden bg-brand-ink xl:h-[calc(100svh-7rem)]"
      role="region"
      aria-label="Featured clean energy solutions"
      aria-roledescription="carousel"
    >
      <div className="absolute inset-0">
        {heroSlides.map((slide, index) => {
          const className = `absolute inset-0 h-full w-full object-cover object-center ${
            index === active ? 'z-[2] opacity-100 transition-opacity duration-1000' : index === previous ? 'z-[1] opacity-100' : 'opacity-0'
          }`;
          if (index === 0) return <OpeningPicture key={slide.image} alt={slide.alt} className={className} />;
          return loadRest ? <SmartImage key={slide.image} src={slide.image} alt={slide.alt} sizes="100vw" className={className} /> : null;
        })}
        <div className="absolute inset-0 z-[3] bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
        <div className="absolute inset-0 z-[3] bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      </div>

      <div className="container relative z-10 flex flex-1 flex-col justify-end pb-10 sm:justify-center sm:pb-0">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          className="max-w-4xl"
        >
          {/* Every slide's text shares one grid cell, so the buttons stay put when the headline changes. */}
          <div className="grid items-end">
            {heroSlides.map((slide, index) => {
              const isActive = index === active;
              const Heading = isActive ? 'h1' : 'div';
              return (
                <div
                  key={slide.image}
                  aria-hidden={!isActive}
                  className={`[grid-area:1/1] ${
                    isActive
                      ? 'translate-y-0 opacity-100 transition duration-700 ease-out motion-reduce:transition-none'
                      : 'invisible translate-y-3 opacity-0'
                  }`}
                >
                  <p className="mb-5 flex items-center gap-3 text-base font-medium text-white">
                    <span className="h-5 w-1 shrink-0 bg-brand-primary" aria-hidden="true" />
                    {slide.tag}
                  </p>
                  <Heading className="text-[clamp(2.5rem,6.4vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-white [text-wrap:balance]">
                    {slide.title} <span className="text-[#FF874A]">{slide.accent}</span>
                  </Heading>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 lg:text-lg">{slide.desc}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-8 flex flex-wrap gap-3 sm:mt-10">
            <Link href="/contact" className="soft-btn group !min-h-[3.25rem] !px-7 !text-base">
              Get a Quote
              <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              href={heroSlides[active].cta.href}
              className="inline-flex min-h-[3.25rem] items-center justify-center rounded-lg border border-white/70 px-7 text-base font-semibold text-white transition-colors hover:bg-white hover:text-brand-ink"
            >
              {heroSlides[active].cta.label}
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Slide selector: each tab fills while its photo is on screen */}
      <div className="relative z-10 bg-black/35" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}>
        <div className="container flex items-stretch gap-4 !pr-24 lg:gap-8 lg:!pr-32">
          <div className="grid flex-1 grid-cols-4 gap-2 lg:gap-6" role="group" aria-label="Choose hero image">
            {heroSlides.map((slide, index) => {
              const isActive = index === active;
              return (
                <button
                  key={slide.image}
                  type="button"
                  onClick={() => showSlide(index)}
                  aria-label={`Show slide ${index + 1}: ${slide.label}`}
                  aria-pressed={isActive}
                  className={`relative min-h-[3.25rem] text-left text-sm transition-colors lg:min-h-[4.5rem] lg:text-base ${isActive ? 'font-semibold text-white' : 'text-white/75 hover:text-white'}`}
                >
                  <span className="absolute inset-x-0 top-0 h-[3px] bg-white/30" aria-hidden="true">
                    {isActive && (
                      <span
                        className={`block h-full bg-brand-primary ${reduceMotion ? '' : 'hero-progress'}`}
                        style={reduceMotion ? undefined : { animationDuration: `${SLIDE_SECONDS}s`, animationPlayState: paused ? 'paused' : 'running' }}
                        onAnimationEnd={() => {
                          if (!reduceMotion) showSlide((index + 1) % heroSlides.length);
                        }}
                      />
                    )}
                  </span>
                  <span className="hidden md:block">{slide.label}</span>
                </button>
              );
            })}
          </div>
          <div className="order-first flex items-center gap-1 whitespace-nowrap text-sm tabular-nums text-white/85">
            <span>
              {String(active + 1).padStart(2, '0')} / {String(heroSlides.length).padStart(2, '0')}
            </span>
            {!reduceMotion && (
              <button
                type="button"
                onClick={() => setStopped(!stopped)}
                aria-label={stopped ? 'Play slides' : 'Pause slides'}
                className="grid h-11 w-9 place-items-center transition-colors hover:text-white"
              >
                {stopped ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturePanels() {
  const [open, setOpen] = useState(0);

  return (
    <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-14 lg:h-[34rem] lg:gap-2 lg:overflow-visible lg:px-0">
      {features.map((feature, index) => {
        const isOpen = index === open;
        return (
          <Link
            key={feature.title}
            href={feature.href}
            onMouseEnter={() => setOpen(index)}
            onFocus={() => setOpen(index)}
            className={`group relative h-[25rem] w-[80vw] max-w-[22rem] shrink-0 snap-center overflow-hidden bg-brand-ink lg:h-full lg:w-auto lg:max-w-none lg:shrink lg:basis-0 lg:transition-[flex-grow] lg:duration-500 lg:ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
              isOpen ? 'lg:grow-[2.4]' : 'lg:grow-[1]'
            }`}
          >
            <SmartImage src={feature.image} alt={feature.title} sizes="(min-width: 1024px) 50vw, 80vw" className="absolute inset-0 h-full w-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 via-45% to-black/5" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white lg:p-5 xl:p-7">
              <feature.icon className="mb-4 h-8 w-8 text-[#FF874A]" strokeWidth={1.6} aria-hidden="true" />
              <p className="text-sm text-white/85">{index === 0 ? 'Clean Energy for Tomorrow' : feature.badge}</p>
              <h3 className="mt-1 text-2xl leading-tight lg:max-w-[12rem] lg:text-xl xl:text-2xl">{feature.title}</h3>
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-500 ${isOpen ? 'lg:grid-rows-[1fr] lg:opacity-100' : 'lg:grid-rows-[0fr] lg:opacity-0'}`}
              >
                <div className="overflow-hidden">
                  <p className="pt-3 text-base leading-relaxed text-white/85 lg:w-[24rem]">{feature.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-2 pb-1 font-semibold">
                    <span className="link-line">Explore Solution</span> <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export default function SolarHero() {
  return (
    <>
      <Hero />

      <section className="border-b border-brand-border bg-white">
        <dl className="container grid grid-cols-3 divide-x divide-brand-border">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end py-7 pl-3 first:pl-0 sm:pl-8 lg:py-10 lg:pl-12">
              <dt className="mt-1 text-xs leading-snug text-brand-slate sm:text-base">{stat.label}</dt>
              <dd className={`whitespace-nowrap text-[1.7rem] font-semibold leading-none tracking-tight sm:text-5xl lg:text-6xl ${stat.color}`}>
                <CountUp end={stat.end} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="overflow-hidden bg-brand-bg-warm py-16 lg:py-24">
        <div className="container">
          <SectionHeader
            label="What We Do"
            title="Intelligent Energy Solutions"
            desc="Integrated solar, energy storage, EV charging and AI-powered energy management."
            action={
              <Link href="/solutions" className="group inline-flex items-center gap-2 font-semibold text-brand-primary">
                <span className="link-line">View All Solutions</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            }
          />
          <FeaturePanels />
        </div>
      </section>
    </>
  );
}
