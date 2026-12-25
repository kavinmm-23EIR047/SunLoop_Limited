'use client';

import { IMAGES } from '@/data/images';
import { SmartImage } from '@/components/SmartImage';
import Link from 'next/link';
import {
  ArrowRight,
  BatteryCharging,
  ShieldCheck,
  Sun,
  Zap,
} from 'lucide-react';
import { SolutionHero } from '../../components/SolutionHero';
import { solutionCards } from '../../data/solutionCards';
import { Button, Reveal } from '../../components/UI';

export default function Solutions() {
  return (
    <main className="min-h-screen bg-[#FAFAF5] font-sans">
      <SolutionHero
        image={IMAGES.ecosystemHero}
        imageAlt="Sunloop integrated energy solutions"
        eyebrow="Integrated energy solutions"
        title="Solar, storage and charging for your site."
        accent=""
      />

      <section className="container py-16 md:py-20">
        <Reveal className="mb-10 max-w-2xl md:mb-12">
          <p className="eyebrow">Choose your solution</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">Find the right mix for your project.</h2>
          <p className="mt-4 text-base leading-relaxed text-brand-slate">
            Compare options for homes, businesses, farms and larger sites. Each project starts with the way you use power.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {solutionCards.map((solution, index) => {
            const Icon = solution.icon;
            const lead = index === 0;
            return (
              <Reveal key={solution.href} className={lead ? 'md:col-span-2' : ''}>
                <Link
                  href={solution.href}
                  className={`group relative grid h-full border border-brand-border bg-white after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:origin-left after:scale-x-0 after:bg-brand-primary after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                    lead ? 'lg:grid-cols-[1.35fr_1fr]' : 'grid-rows-[auto_1fr]'
                  }`}
                >
                  <div className={`relative overflow-hidden bg-slate-100 ${lead ? 'aspect-[16/9] lg:aspect-auto lg:min-h-[28rem]' : 'aspect-[16/9]'}`}>
                    <SmartImage
                      src={solution.image}
                      alt=""
                      sizes={lead ? '(min-width: 1024px) 60vw, 100vw' : '(min-width: 768px) 50vw, 100vw'}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col p-6 lg:justify-center lg:p-10">
                    <p className="flex items-center gap-2 text-sm font-semibold text-brand-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" /> 0{index + 1} · {solution.label}
                    </p>
                    <h2 className={`mt-3 text-2xl text-brand-ink ${lead ? 'sm:text-4xl' : 'sm:text-3xl'}`}>{solution.title}</h2>
                    <p className="mt-1 text-sm text-brand-slate">{solution.shortTitle}</p>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-brand-slate">{solution.description}</p>
                    <span className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-primary lg:mt-auto lg:pt-6">
                      <span className="link-line">Explore solution</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="border-y border-black/[0.06] bg-white py-16 md:py-20">
        <div className="container">
          <Reveal className="grid items-end gap-6 lg:grid-cols-[1fr_0.8fr]">
            <div>
              <p className="eyebrow">Plan in stages</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">Start with what you need today.</h2>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-brand-slate lg:justify-self-end">
              Solar, battery storage and EV charging can be planned together or added over time. The AI Energy Management Portal is in preview, with full cloud features in development.
            </p>
          </Reveal>

          <Reveal className="mt-10 grid border-y border-brand-border sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Sun, title: 'Generate', description: 'Solar production matched to your site.' },
              { icon: BatteryCharging, title: 'Store', description: 'Battery capacity for backup and flexibility.' },
              { icon: Zap, title: 'Use', description: 'Smart charging for vehicles and loads.' },
              { icon: ShieldCheck, title: 'Manage', description: 'Plan the system around your site and power use.' },
            ].map((item) => (
              <div key={item.title} className="border-b border-brand-border py-7 last:border-b-0 sm:px-7 lg:border-b-0 lg:border-l lg:py-10 lg:first:border-l-0 lg:first:pl-0">
                <item.icon className="h-8 w-8 text-brand-primary" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="mt-5 text-xl text-brand-ink">{item.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-brand-slate">{item.description}</p>
              </div>
            ))}
          </Reveal>

          <Reveal className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl bg-brand-ink p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-xs font-bold text-brand-apricot">Design your system</p>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-white/75">Tell us where the project is and what you need power for. Our team can help you explore the options.</p>
            </div>
            <Button href="/contact" className="shrink-0">Talk to an expert <ArrowRight className="ml-2 h-4 w-4" /></Button>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
