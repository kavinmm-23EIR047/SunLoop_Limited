'use client';

import { IMAGES } from '@/data/images';
import { SmartImage } from '@/components/SmartImage';
import React from 'react';
import { motion } from 'framer-motion';
import { BatteryCharging, Gauge, Sun, Wind } from 'lucide-react';
import { Reveal } from '../../../components/UI';
import { SolutionHero } from '../../../components/SolutionHero';

const microgridComponents = [
  {
    title: 'High Efficiency Solar Module',
    description: 'N-type HJT and TOPCon modules for commercial and industrial solar projects. The right panel depends on the site and system design.',
    image: IMAGES.microgridSolarModules,
    imageAlt: 'High-efficiency solar modules at a microgrid site',
    icon: Sun,
  },
  {
    title: 'Modular Central PV Inverter',
    description: 'For utility-scale solar plants, this inverter uses 1.1 MW modules that can be combined into systems up to 8.8 MW. Each module has its own MPPT, which gives designers more flexibility when arranging the plant.',
    image: IMAGES.microgridCentralInverter,
    imageAlt: 'Modular central PV inverter at a solar farm',
    icon: Gauge,
  },
  {
    title: 'Liquid Cooling Storage Battery Container',
    description: 'This liquid-cooled storage container is available in 6.25, 5.015 and 3.727 MWh configurations. It is designed for functions such as peak management, demand response and backup power. The system includes layered fire and thermal protection, IP67-rated battery packs and cloud monitoring.',
    image: IMAGES.microgridBatteryContainer,
    imageAlt: 'Liquid-cooled battery storage container for a microgrid',
    icon: BatteryCharging,
  },
  {
    title: 'PCS + Transformer Container',
    description: 'This container combines an inverter and booster for grid-connected or islanded storage projects. It supports 6–35 kV grid voltages, 1500 V DC, black start and response times under 10 ms. The unit is rated up to 99% efficiency, with IP65 protection and C4–C5 corrosion resistance.',
    image: IMAGES.microgridPcsTransformer,
    imageAlt: 'PCS and transformer container for energy storage',
    icon: Gauge,
  },
  {
    title: 'Diesel Generator Set',
    description: 'Generator sets range from several hundred kVA to megawatt-class output. They can be configured for backup or continuous power and can run grid-connected, off-grid or in parallel. Common-rail injection, turbocharging and remote monitoring are available features.',
    image: IMAGES.microgridDieselGenerator,
    imageAlt: 'Diesel generator set for a microgrid',
    icon: Gauge,
  },
  {
    title: 'Onshore & Offshore Wind Turbine Generator',
    description: 'These turbines use direct-drive permanent-magnet generators and control systems that monitor operation. They may suit industrial sites, islands and remote areas where wind conditions support a project.',
    image: IMAGES.microgridWindTurbine,
    imageAlt: 'Onshore wind turbine generator',
    icon: Wind,
  },
  {
    title: 'Full Power Wind Power Converter',
    description: 'Modular wind power converters are available from 1 MW to 30 MW, with 690 V, 950 V and 1140 V options for 50 or 60 Hz systems. Air-cooled and liquid-cooled configurations are available for different operating conditions.',
    image: IMAGES.microgridWindConverter,
    imageAlt: 'Full power wind turbine converter',
    icon: Wind,
  },
  {
    title: 'Customized PV Mounting Structure Solutions',
    description: 'Mounting options include concrete bases, screw piles, direct-buried steel and floating platforms. Tracking systems are available on request. The main structure uses zinc-aluminum-magnesium alloy.',
    image: IMAGES.microgridPvMounting,
    imageAlt: 'Customized solar PV mounting structure',
    icon: Sun,
  },
  {
    title: 'Energy Management System (EMS)',
    description: 'The microgrid energy management system brings together data from solar, wind, generators, batteries, EV chargers and site loads. It supports power forecasting, balancing, grid-connected and off-grid operation, black start, peak shaving and coordination with grid or virtual power plant platforms.',
    image: IMAGES.microgridEms,
    imageAlt: 'Microgrid energy management system control room',
    icon: Gauge,
  },
  {
    title: 'Cloud Platform',
    description: 'The cloud platform collects operating data from solar, storage and other renewable energy plants. It gives teams a shared view of plant performance and supports monitoring, maintenance planning and fault review across sites.',
    image: IMAGES.microgridCloudPlatform,
    imageAlt: 'Cloud platform for renewable energy plant monitoring',
    icon: Gauge,
  },
];

export default function SmartMicrogridPage() {
  return (
    <main className="min-h-screen bg-[#FAFAF5] pb-16 font-sans">
      <SolutionHero
        image={IMAGES.microgridHero}
        imageAlt="Grid-scale microgrid solution"
        eyebrow="Utility & developer solutions"
        title="Grid-Scale Solar, ESS &amp; EV Microgrid Solutions"
        description="Plan grid-connected or off-grid systems that bring together solar, wind, battery storage, generators and site loads."
        icon={Wind}
        metric="Modular systems from hundreds of kW to multi-megawatt scale"
      />

      <section className="py-14 md:py-20 overflow-hidden">
        <div className="container max-w-5xl">
          <div className="grid items-center gap-9 md:grid-cols-2 md:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="space-y-4"
            >
              <span className="eyebrow inline-block">HOW A MICROGRID WORKS</span>
              <h2 className="text-2xl font-bold tracking-tight text-brand-ink md:text-3xl">Solar, wind, storage and backup power</h2>
              <p className="text-base leading-relaxed text-brand-slate">A microgrid can combine solar and wind with batteries, diesel or gas generators, and the site's electrical loads. It can connect to the grid or operate independently, depending on the project design.</p>
              <p className="text-base leading-relaxed text-brand-slate">A central controller coordinates generation and storage. The system can support power balancing, peak shaving and transitions between grid-connected and off-grid operation.</p>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="rounded-sm bg-brand-primary px-3 py-1.5 text-xs font-bold text-white">Off Grid</span>
                <span className="rounded-sm border border-brand-primary/25 bg-orange-50 px-3 py-1.5 text-xs font-bold text-brand-primary">On/Off Grid</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-black/[0.07] bg-white shadow-md">
                <SmartImage src={IMAGES.microgridHero} alt="Wind, solar, storage and generator microgrid" className="h-full w-full object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-t border-black/[0.06] py-14 md:py-20 overflow-hidden">
        <div className="container max-w-5xl space-y-16">
          <Reveal className="max-w-2xl space-y-3">
            <span className="eyebrow inline-block">SYSTEM COMPONENTS</span>
            <h2 className="text-2xl font-bold tracking-tight text-brand-ink md:text-3xl">Equipment used in a microgrid</h2>
          </Reveal>
          {microgridComponents.map((component, index) => {
            const Icon = component.icon;
            return (
              <div key={component.title} className="grid items-center gap-8 border-b border-black/[0.07] pb-16 last:border-0 last:pb-0 md:grid-cols-2 md:gap-12">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className={`space-y-4 ${index % 2 === 1 ? 'md:order-1' : ''}`}
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-orange-100 text-brand-primary"><Icon className="h-5 w-5" /></span>
                  <h3 className="text-2xl font-bold leading-tight tracking-tight text-brand-ink md:text-3xl">{component.title}</h3>
                  <p className="text-base leading-relaxed text-brand-slate">{component.description}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
                  className={index % 2 === 1 ? 'md:order-2' : ''}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-black/[0.07] bg-white shadow-md">
                    <SmartImage src={component.image} alt={component.imageAlt} className="h-full w-full object-cover" />
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
