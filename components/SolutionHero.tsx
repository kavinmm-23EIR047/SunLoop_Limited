'use client';

import { LucideIcon } from 'lucide-react';
import { Reveal } from './UI';
import { SmartImage } from './SmartImage';

export function SolutionHero({
  image,
  fallbackImage,
  imageAlt,
  eyebrow,
  title,
  accent,
  icon: Icon,
}: {
  image: string;
  fallbackImage?: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  /** Closing words shown in orange. Defaults to the last word; pass '' for none. */
  accent?: string;
  description?: string;
  icon?: LucideIcon;
  metric?: string;
}) {
  const titleAccent = accent ?? title.slice(title.lastIndexOf(' ') + 1);
  const titlePrefix = titleAccent ? title.slice(0, title.length - titleAccent.length) : title;

  return (
    <section className="relative bg-white">
      <div className="relative h-[46vh] min-h-[17rem] w-full overflow-hidden bg-slate-100 sm:h-[62vh] sm:min-h-[26rem] sm:max-h-[42rem]">
        <SmartImage
          src={image}
          fallback={fallbackImage}
          alt={imageAlt}
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </div>

      {/* The title panel laps over the photo, so the picture stays clear and the text stays readable. */}
      <div className="container relative z-10">
        <div className="-mx-5 border-t-4 border-brand-primary bg-white px-5 py-7 sm:mx-0 sm:-mt-28 sm:max-w-3xl sm:px-10 sm:pb-12 sm:pt-9 lg:-ml-10">
          <Reveal className="space-y-4">
            <p className="eyebrow">
              {Icon && <Icon className="h-5 w-5" aria-hidden="true" />}
              {eyebrow}
            </p>
            <h1 className="text-[2rem] text-brand-ink sm:text-5xl lg:text-[3.5rem]">
              {titlePrefix}
              {titleAccent && <span className="text-brand-primary">{titleAccent}</span>}
            </h1>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
