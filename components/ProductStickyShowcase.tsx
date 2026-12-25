'use client';

import { IMAGES } from '@/data/images';
import { SmartImage } from '@/components/SmartImage';
import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Activity,
  ShieldCheck,
  BarChart3,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { Reveal } from './UI';
import { AIPortalLiveDashboard } from './AIPortalLiveDashboard';

interface ProductItem {
  id: string;
  eyebrow: string;
  title: string;
  tagline: string;
  desc: string;
  image: string;
  fallbackImage: string;
  spec1: { title: string; desc: string };
  spec2: { title: string; desc: string };
  ctaText: string;
  ctaLink: string;
}

const productsList: ProductItem[] = [
  {
    id: 'solar',
    eyebrow: '01 / Generate',
    title: 'Solar Power Plants',
    tagline: 'Rooftop · Ground-Mounted · Utility-Scale',
    desc: 'End-to-end solar PV design, installation and maintenance for residential rooftops, industrial sites and utility-scale projects.',
    image: IMAGES.indiaSolarPowerPlant,
    fallbackImage: IMAGES.solarPanels,
    spec1: { title: '3 kW to 1 MW+', desc: 'Rooftop & Ground-Mounted' },
    spec2: { title: 'High Yield', desc: 'AI Asset Telemetry' },
    ctaText: 'Explore Solar Power',
    ctaLink: '/products/solar-power',
  },
  {
    id: 'ess',
    eyebrow: '02 / Store',
    title: 'Energy Storage Systems (ESS)',
    tagline: 'Wall-Mounted · Trolley-Type · Containerized',
    desc: 'Lithium-ion and LiFePO4 battery storage from 5 kWh to 500+ kWh for backup power, peak-demand shaving and energy independence.',
    image: IMAGES.indiaEnergyStorage,
    fallbackImage: IMAGES.energyStorage,
    spec1: { title: '5 kWh to 500+ kWh', desc: 'Stackable Capacity' },
    spec2: { title: 'Peak Shaving', desc: 'Automated AI Optimization' },
    ctaText: 'Explore Energy Storage',
    ctaLink: '/products/energy-storage',
  },
  {
    id: 'ev',
    eyebrow: '03 / Drive',
    title: 'EV Charging Infrastructure',
    tagline: 'AC Chargers · DC Fast Chargers',
    desc: 'AC chargers for homes and communities plus DC fast chargers for commercial hubs and fleets with remote monitoring and payment integration.',
    image: IMAGES.indiaEvCharging,
    fallbackImage: IMAGES.acCharging,
    spec1: { title: '7.4 kW to 240 kW', desc: 'AC + DC Fast Charging' },
    spec2: { title: 'AI Connected', desc: 'Remote Monitoring & Billing' },
    ctaText: 'Explore EV Charging',
    ctaLink: '/products/ev-charging',
  },
];

function ProductRows() {
  return (
    <div className="container space-y-14 pb-16 md:space-y-20 lg:space-y-24 lg:pb-24">
      {productsList.map((item, index) => {
        const imageRight = index % 2 === 1;
        return (
          <article key={item.id} className="grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">
            <div className={`relative aspect-[4/3] overflow-hidden rounded-card bg-slate-100 ${imageRight ? 'md:order-2' : ''}`}>
              <SmartImage
                src={item.image}
                alt={item.title}
                sizes="(min-width: 1440px) 640px, (min-width: 768px) 50vw, 100vw"
                className="absolute inset-0 h-full w-full object-cover object-center"
                fallback={item.fallbackImage}
              />
            </div>

            <Reveal className="flex min-w-0 flex-col justify-center">
              <p className="eyebrow">{item.eyebrow}</p>
              <h3 className="mt-3 text-3xl leading-tight text-brand-ink lg:text-[2.6rem]">{item.title}</h3>
              <p className="mt-2 text-sm text-brand-slate">{item.tagline}</p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-slate">{item.desc}</p>
              <dl className="mt-7 grid max-w-xl grid-cols-2 divide-x divide-brand-border border-y border-brand-border">
                {[item.spec1, item.spec2].map((spec) => (
                  <div key={spec.title} className="py-4 pl-5 pr-2 first:pl-0">
                    <dt className="text-lg font-semibold leading-snug text-brand-ink lg:text-xl">{spec.title}</dt>
                    <dd className="mt-0.5 text-sm text-brand-slate">{spec.desc}</dd>
                  </div>
                ))}
              </dl>
              <Link href={item.ctaLink} className="soft-btn mt-8 w-fit">
                {item.ctaText} <ArrowUpRight aria-hidden="true" />
              </Link>
            </Reveal>
          </article>
        );
      })}
    </div>
  );
}

const portalPoints = [
  { icon: Activity, title: 'Live Monitoring & Instant Telemetry', desc: 'Sub-second generation and consumption stream.' },
  { icon: BarChart3, title: 'Automated Peak Shaving & Storage AI', desc: 'Lowers grid tariff charges during peak hours.' },
  { icon: ShieldCheck, title: '24/7 Predictive Fault Diagnostics', desc: 'Continuous remote health tracking and zero downtime.' },
];

function AIPortalDashboardSection() {
  return (
    <section className="bg-slate-950 py-16 text-white lg:py-24">
      <div className="container grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow mb-3">
            <Sparkles className="h-4 w-4" aria-hidden="true" /> Sunloop Energy AI
          </p>
          <h2 className="text-4xl text-white sm:text-5xl">
            Sunloop <span className="text-brand-primary">AI Portal</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-300">
            Real-time telemetry, automated peak shaving and predictive maintenance alerts synchronized across every connected Solar, ESS and EV asset.
          </p>
          <ul className="mt-8 divide-y divide-white/15 border-y border-white/15">
            {portalPoints.map((point) => (
              <li key={point.title} className="flex gap-4 py-4">
                <point.icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" aria-hidden="true" />
                <div>
                  <h3 className="text-base text-white">{point.title}</h3>
                  <p className="mt-0.5 text-sm text-slate-400">{point.desc}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link href="/ai-portal" className="soft-btn group mt-8">
              See the AI Portal
              <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
        </Reveal>
        <Reveal className="min-w-0 lg:col-span-7" delay={0.1}>
          <AIPortalLiveDashboard />
        </Reveal>
      </div>
    </section>
  );
}

export default function ProductStickyShowcase() {
  return (
    <div className="w-full bg-white">
      <ProductRows />
      <AIPortalDashboardSection />
    </div>
  );
}
