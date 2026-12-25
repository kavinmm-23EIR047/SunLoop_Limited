'use client';

import { IMAGES } from '@/data/images';
import { SmartImage } from '@/components/SmartImage';
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sun } from 'lucide-react';
import { Reveal } from '../../../components/UI';
import { SolutionHero } from '../../../components/SolutionHero';

const solarPVSolutions = [
  {
    number: '01',
    title: 'Residential Solar PV System Solution',
    description: 'Rooftop solar can help a home use less grid electricity. System size depends on roof space, household use and local conditions.',
    image: IMAGES.residentialSolarPVSystemSolution,
    imageAlt: 'Residential rooftop solar PV system',
  },
  {
    number: '02',
    title: 'Commercial & Industrial Solar PV System Solution',
    description: 'Solar for factories and commercial buildings, planned around roof area, site demand and the way the business operates.',
    image: IMAGES.commercialIndustrialSolarPvSystemSolution,
    imageAlt: 'Commercial and industrial solar PV system',
  },
  {
    number: '03',
    title: 'Utility-Scale PV Power Plant Solutions',
    description: 'Ground-mounted solar plants for larger projects. Site conditions, grid requirements and maintenance needs shape the design.',
    image: IMAGES.solarHeroBgRealistic,
    imageAlt: 'Utility-scale solar PV power plant',
  },
];

export default function SolarPVSolutionPage() {
  return (
    <main className="min-h-screen bg-[#FAFAF5] pb-16 font-sans">
      <SolutionHero
        image={IMAGES.solarPanels}
        imageAlt="Solar PV System Solutions"
        eyebrow="01 / Generate"
        title="Solar PV System Solutions"
        description="Rooftop and ground-mounted solar systems for homes, businesses and larger projects."
        icon={Sun}
        metric="From 3 kW rooftop systems to multi-megawatt solar plants"
      />

      <section className="py-14 md:py-20 overflow-hidden">
        <div className="container max-w-5xl space-y-16">
          {solarPVSolutions.map((solution, index) => (
            <div key={solution.number} className="grid items-center gap-8 border-b border-black/[0.07] pb-16 last:border-0 last:pb-0 md:grid-cols-2 md:gap-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className={`space-y-4 ${index % 2 === 1 ? 'md:order-1' : ''}`}
              >
                <span className="eyebrow inline-block">SOLUTION {solution.number}</span>
                <h2 className="text-2xl font-bold leading-tight tracking-tight text-brand-ink md:text-3xl">{solution.title}</h2>
                <p className="text-base leading-relaxed text-brand-slate">{solution.description}</p>
                <Link href="/contact" className="inline-flex items-center gap-1 pt-2 text-xs font-bold text-brand-primary hover:underline">
                  Discuss Your Project <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
                className={index % 2 === 1 ? 'md:order-2' : ''}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-black/[0.07] bg-white shadow-md">
                  <SmartImage src={solution.image} alt={solution.imageAlt} className="h-full w-full object-cover" />
                  <span className="absolute left-4 top-4 rounded-sm bg-brand-ink px-3 py-1 text-xs font-bold text-white shadow-sm">
                    SOLUTION {solution.number}
                  </span>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
