import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BatteryCharging,
  Building2,
  Car,
  Handshake,
  Home as HomeIcon,
  MapPin,
  Radio,
  Smartphone,
  Sun,
  Zap,
} from 'lucide-react';
import ConnectedJourneyScrollShowcase from '@/components/ConnectedJourneyScrollShowcase';
import ProductStickyShowcase from '@/components/ProductStickyShowcase';
import { SmartImage } from '@/components/SmartImage';
import SolarHero from '@/components/SolarHero';
import { Reveal, SectionHeader } from '@/components/UI';
import { IMAGES } from '@/data/images';

function TransmissionTowerIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2v20" />
      <path d="m5 6 7-4 7 4" />
      <path d="m4 12 8-2 8 2" />
      <path d="m3 18 9-2 9 2" />
      <path d="m7 6 5 16 5-16" />
      <path d="m6 12 6 10 6-10" />
    </svg>
  );
}

const segments = [
  {
    icon: HomeIcon,
    label: '01 / Residential',
    title: 'Homeowners',
    desc: 'Use rooftop solar to lower the amount of electricity you buy, with battery backup available for outages.',
    image: IMAGES.segmentHomeownersClean,
    alt: 'Residential Solar and ESS Home Solution',
    href: '/solutions/home-owners',
    cta: 'Explore Home Solutions',
    features: [
      { icon: Sun, label: 'Rooftop Solar PV' },
      { icon: BatteryCharging, label: 'Home Lithium ESS' },
      { icon: Car, label: 'EV Charger Ready' },
      { icon: Smartphone, label: 'Smart AI App' },
    ],
  },
  {
    icon: Building2,
    label: '02 / Commercial',
    title: 'Businesses',
    desc: 'Use rooftop solar and storage to manage site demand, or add EV charging for staff, customers or fleets.',
    image: IMAGES.segmentBusinessesClean,
    alt: 'Commercial Solar and EV Fleet Solution',
    href: '/solutions/business-owners',
    cta: 'Explore Business Solutions',
    features: [
      { icon: Building2, label: 'C&I Solar' },
      { icon: Car, label: 'Fleet EV Hubs' },
      { icon: BarChart3, label: 'Peak Shaving' },
    ],
  },
  {
    icon: TransmissionTowerIcon,
    label: '03 / Utility & B2B',
    title: 'Utilities & Developers',
    desc: 'Combine solar, battery storage and EV charging across utility or developer projects.',
    image: IMAGES.segmentUtilityClean,
    alt: 'Utility-Scale Microgrid and BESS Solution',
    href: '/solutions/smart-microgrid',
    cta: 'Explore Utility Solutions',
    features: [
      { icon: Sun, label: 'Multi-MW Solar' },
      { icon: BatteryCharging, label: 'Container BESS' },
      { icon: Radio, label: 'SCADA Microgrid' },
    ],
  },
];

const partnerBenefits = [
  { icon: MapPin, label: 'Regional Exclusivity' },
  { icon: Zap, label: 'Solar + ESS + EV Stack' },
  { icon: Handshake, label: 'Direct OEM Support' },
];

export default function Home() {
  return (
    <main className="min-w-0 overflow-clip bg-white font-sans">
      <SolarHero />

      <section className="bg-white pt-16 lg:pt-24">
        <div className="container pb-10 lg:pb-14">
          <SectionHeader
            label="Core Solutions"
            title="Solar, storage and charging that work together"
            desc="Start with the system you need now. Add solar, battery storage or EV charging as your needs change."
          />
        </div>
        <ProductStickyShowcase />
      </section>

      <ConnectedJourneyScrollShowcase />

      <section className="bg-brand-bg-warm py-16 lg:py-24">
        <div className="container">
          <SectionHeader
            label="Energy for homes, businesses and utilities"
            title={<><span className="text-brand-primary">Choose the setup</span> that fits your site</>}
            desc="Solar and battery systems for homes, businesses and larger energy projects. Each setup can be planned around the site and how you use power."
          />

          <Reveal className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {segments.map((segment) => (
              <article
                key={segment.title}
                className="group relative flex flex-col border border-brand-border bg-white after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:origin-left after:scale-x-0 after:bg-brand-primary after:transition-transform after:duration-300 hover:after:scale-x-100 md:last:col-span-2 lg:last:col-span-1"
              >
                <div className="aspect-[16/10] border-b border-brand-border bg-[#FFFDF9] p-5 md:max-lg:group-last:aspect-[21/9]">
                  <SmartImage src={segment.image} alt={segment.alt} sizes="(min-width: 1024px) 420px, 100vw" className="h-full w-full object-contain mix-blend-multiply" />
                </div>
                <div className="flex flex-1 flex-col p-6 lg:p-8">
                  <p className="flex items-center gap-2 text-sm font-semibold text-brand-primary">
                    <segment.icon className="h-4 w-4" aria-hidden="true" /> {segment.label}
                  </p>
                  <h3 className="mt-3 text-2xl text-brand-ink lg:text-[1.75rem]">
                    For <span className="text-brand-primary">{segment.title}</span>
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-brand-slate">{segment.desc}</p>
                  <ul className="mb-8 mt-6 grid gap-x-4 gap-y-3 text-sm text-brand-ink sm:grid-cols-2">
                    {segment.features.map((feature) => (
                      <li key={feature.label} className="flex items-center gap-2">
                        <feature.icon className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" /> {feature.label}
                      </li>
                    ))}
                  </ul>
                  <Link href={segment.href} className="mt-auto inline-flex items-center gap-2 font-semibold text-brand-primary after:absolute after:inset-0">
                    <span className="link-line">{segment.cta}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <Reveal className="container grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-3">Launching Partners</p>
            <h2 className="text-4xl text-brand-ink sm:text-5xl lg:text-6xl">
              Become a <span className="text-brand-primary">Launching Partner</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-slate lg:text-lg">
              We&apos;re onboarding launching partners across India to bring integrated clean energy infrastructure to their region.
            </p>
            <ul className="mt-8 grid border-y border-brand-border sm:grid-cols-3 sm:divide-x sm:divide-brand-border">
              {partnerBenefits.map((benefit) => (
                <li key={benefit.label} className="flex items-center gap-3 py-3 text-base font-semibold text-brand-ink sm:flex-col sm:items-start sm:px-5 sm:py-5 sm:first:pl-0">
                  <benefit.icon className="h-6 w-6 shrink-0 text-brand-primary" strokeWidth={1.7} aria-hidden="true" />
                  {benefit.label}
                </li>
              ))}
            </ul>
            <Link href="/contact" className="soft-btn mt-8 !min-h-[3.25rem] !px-7 !text-base">
              Become a Launching Partner <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-5">
            <SmartImage
              src={IMAGES.partnerHandshakeClean}
              alt="SunLoop Launching Partners Handshake"
              sizes="(min-width: 1024px) 540px, 100vw"
              className="mx-auto h-auto w-full max-w-[34rem] object-contain"
            />
          </div>
        </Reveal>
      </section>
    </main>
  );
}
