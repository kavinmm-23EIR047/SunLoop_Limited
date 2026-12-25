'use client';

import { Check, Eye, HeartHandshake, Lightbulb, ShieldCheck, Sparkles, Target } from 'lucide-react';
import { Reveal, SectionTitle } from '../../components/UI';

const values = [
  ['Practical ideas', 'We look for useful ways to make energy systems easier to plan, use and manage.', Lightbulb],
  ['Sustainability', 'We help customers make greater use of solar power and other renewable energy.', Sparkles],
  ['Customer relationships', 'We work with customers through planning, installation and ongoing service.', HeartHandshake],
  ['Reliability', 'We plan each system around the site, its equipment and the way it will be used.', ShieldCheck],
  ['Clear communication', 'We explain the system, its expected performance and the choices involved.', Eye],
  ['Care in the details', 'Good electrical design, safe installation and dependable service all matter.', Target],
] as const;

export default function Company() {
  return (
    <main className="font-sans bg-[#FAFAF3]">
      <section className="border-b border-brand-border py-16 lg:py-24">
        <Reveal className="container max-w-5xl">
          <p className="eyebrow mb-4">About Sunloop Energy</p>
          <h1 className="text-4xl text-brand-ink sm:text-5xl lg:text-6xl">
            Solar, storage and EV charging, <span className="text-brand-primary">planned around your site.</span>
          </h1>
          <div className="mt-6 space-y-4 lg:mt-8">
            <p className="max-w-4xl text-lg leading-relaxed text-brand-ink">
              Founded in Coimbatore in 2016, Sunloop works on solar power, battery storage and EV charging projects for homes, businesses and larger sites.
            </p>
            <p className="max-w-4xl text-base leading-relaxed text-brand-slate">
              Our team plans and delivers systems to suit each site and its energy needs. We also have an AI Energy Management Portal in preview; its full cloud features are still in development.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="container grid max-w-5xl gap-5 pt-16 md:grid-cols-2 lg:gap-6 lg:pt-24">
        <Reveal className="rounded-card bg-brand-ink p-7 text-white sm:p-8 lg:p-10">
          <p className="eyebrow mb-4">Vision</p>
          <h2 className="text-xl !leading-snug [text-wrap:pretty] sm:text-2xl lg:text-[1.75rem]">A future where more homes and businesses can use solar power, store the energy they need and charge electric vehicles on site.</h2>
        </Reveal>
        <Reveal className="rounded-card border border-brand-border bg-white p-7 sm:p-8 lg:p-10" delay={0.1}>
          <p className="eyebrow mb-4">Mission</p>
          <h2 className="text-xl !leading-snug text-brand-ink [text-wrap:pretty] sm:text-2xl lg:text-[1.75rem]">Design and deliver solar, battery and EV charging systems that fit the needs of each customer and site.</h2>
        </Reveal>
      </section>

      <section className="container grid max-w-5xl gap-10 py-16 lg:grid-cols-12 lg:py-24">
        <Reveal className="lg:col-span-5">
          <SectionTitle eyebrow="What We're Committed To" title="Good work, from design to support" />
        </Reveal>
        <Reveal className="lg:col-span-7">
          <ul className="border-t border-brand-border text-lg text-brand-ink">
            {[
              'Planning solar power systems around the site and its energy use.',
              'Offering battery storage for backup power and energy management.',
              'Installing EV charging for homes, workplaces and fleet sites.',
              'Developing the AI Energy Management Portal; it is currently available as a preview.',
              'Supporting customers with engineering, installation and after-sales service.',
            ].map((x) => (
              <li key={x} className="flex items-start gap-4 border-b border-brand-border py-5">
                <Check className="mt-1 h-5 w-5 shrink-0 text-brand-primary" aria-hidden="true" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="border-t border-brand-border bg-white py-16 lg:py-24">
        <div className="container max-w-5xl">
          <Reveal>
            <SectionTitle eyebrow="Our Values" title="Built to last. Guided by principles." />
          </Reveal>
          <Reveal className="mt-12 grid gap-px border border-brand-border bg-brand-border sm:grid-cols-2 lg:grid-cols-3">
            {values.map(([title, desc, Icon]) => (
              <div className="bg-white p-7 lg:p-9" key={title}>
                <Icon className="h-8 w-8 text-brand-primary" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="mt-8 text-xl text-brand-ink">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-brand-slate">{desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </main>
  );
}
