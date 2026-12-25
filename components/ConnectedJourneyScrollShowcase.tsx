'use client';

import { useRef, type CSSProperties } from 'react';
import { useInView } from 'framer-motion';
import { CarFront, Sparkles, Sun, Zap } from 'lucide-react';
import { SectionHeader } from './UI';

const stages = [
  {
    num: '01',
    eyebrow: 'Phase One',
    title: 'Start Today',
    desc: 'Purchase any single solution that fits your current needs — Solar PV, Battery ESS, or EV Fast Chargers.',
    foot: 'Solar / Storage / EV → Includes Complimentary AI Portal',
    icon: Sun,
  },
  {
    num: '02',
    eyebrow: 'Phase Two',
    title: 'Add When You Need',
    desc: 'Expand with energy storage when backup power, load shaving, or zero-outage security is required.',
    foot: 'Solar + ESS → Automated Peak-Shaving Active',
    icon: Zap,
  },
  {
    num: '03',
    eyebrow: 'Phase Three',
    title: 'Expand Further',
    desc: 'Integrate EV charging infrastructure when you own an EV or want to monetize commercial parking spaces.',
    foot: 'Solar + ESS + EV → Smart Microgrid Control',
    icon: CarFront,
  },
  {
    num: '04',
    eyebrow: 'Complete Ecosystem',
    title: 'One Ecosystem. Endless Benefits.',
    desc: 'All three pillars synchronized in real time under the Sunloop AI Energy Management Portal.',
    foot: 'Smarter Decisions · Peak Savings · Greener Tomorrow',
    icon: Sparkles,
  },
];

type Stage = (typeof stages)[number];

function StageItem({ stage, index }: { stage: Stage; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const on = useInView(ref, { once: true, amount: 0.35 });
  const Icon = stage.icon;
  const isFinal = index === stages.length - 1;

  return (
    <li ref={ref} data-on={on} style={{ '--stage': index } as CSSProperties} className="journey-stage relative flex flex-col lg:pr-6">
      {/* Line from this stage to the next one: down the side on phones, across on desktop. */}
      {!isFinal && (
        <span
          className="journey-line absolute -bottom-10 left-[calc(-2.5rem-1.5px)] top-12 w-[3px] bg-brand-border lg:bottom-auto lg:left-12 lg:right-0 lg:top-[calc(1.5rem-1.5px)] lg:h-[3px] lg:w-auto"
          aria-hidden="true"
        >
          <span className="journey-fill block h-full w-full bg-brand-primary" />
          <span className="journey-current" />
        </span>
      )}

      <span className="journey-node absolute -left-16 top-0 z-[1] grid h-12 w-12 place-items-center rounded-full border-[3px] lg:relative lg:left-0">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>

      <div className={`journey-body flex flex-1 flex-col lg:mt-8 ${isFinal ? 'bg-brand-ink p-6 text-white lg:-mr-6' : 'lg:py-6'}`}>
        <p className="flex items-baseline gap-3 text-base font-semibold text-brand-primary">
          <span className="text-3xl tabular-nums">{stage.num}</span>
          {stage.eyebrow}
        </p>
        <h3 className="mt-3 text-2xl leading-tight">{stage.title}</h3>
        <p className={`mt-3 text-base leading-relaxed ${isFinal ? 'text-white/80' : 'text-brand-slate'}`}>{stage.desc}</p>
        <div className="mt-auto pt-6">
          <p className={`border-t pt-4 text-sm font-semibold lg:min-h-[4.5rem] ${isFinal ? 'border-white/20 text-[#FF874A]' : 'border-brand-border text-brand-ink'}`}>{stage.foot}</p>
        </div>
      </div>
    </li>
  );
}

/** Power runs along the line and switches on each stage in turn (timing lives in globals.css). */
export default function ConnectedJourneyScrollShowcase() {
  const trackRef = useRef<HTMLOListElement>(null);
  const visible = useInView(trackRef);

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="container">
        <SectionHeader
          label="Why Sunloop"
          title="Build your energy system in stages"
          desc="Start with solar, storage or EV charging. If your needs change, plan the next part around the equipment you already have."
        />

        <ol ref={trackRef} data-visible={visible} className="journey mt-12 grid gap-10 pl-16 lg:mt-20 lg:grid-cols-4 lg:gap-0 lg:pl-0">
          {stages.map((stage, index) => (
            <StageItem key={stage.num} stage={stage} index={index} />
          ))}
        </ol>
      </div>
    </section>
  );
}
