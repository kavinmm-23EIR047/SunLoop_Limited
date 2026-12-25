import { BatteryCharging, Droplets, Grid2X2, Sun, Zap } from 'lucide-react';
import { IMAGES } from '@/data/images';

/** Used by the Solutions page and the Solutions menu. */
export const solutionCards = [
  {
    title: 'Solar PV Solution',
    shortTitle: 'Solar power',
    description: 'Rooftop solar for homes and businesses, planned around the available roof space and how much power the site uses.',
    href: '/solutions/solar-pv',
    image: IMAGES.residentialSolarPVSystemSolution,
    icon: Sun,
    label: 'Generate',
  },
  {
    title: 'Solar & Storage',
    shortTitle: 'Solar with storage',
    description: 'Use solar power during the day and store some of it for later. Battery size and backup depend on your site and needs.',
    href: '/solutions/solar-storage',
    image: IMAGES.residentialSolarStorageSystemSolution,
    icon: BatteryCharging,
    label: 'Store',
  },
  {
    title: 'Solar, Storage & EV Charging',
    shortTitle: 'Solar, storage & charging',
    description: 'Plan solar panels, battery storage and EV charging together for a home, business or fleet site.',
    href: '/solutions/solar-storage-ev-charging',
    image: IMAGES.residentialSolarStorageEvChargingSolution,
    icon: Zap,
    label: 'Enable',
  },
  {
    title: 'Solar Water Pumping',
    shortTitle: 'Agricultural pumping',
    description: 'Solar water pumping for farms, irrigation, livestock and sites without dependable grid access.',
    href: '/solutions/solar-water-pumping',
    image: IMAGES.solarAcWaterPumpingSolution,
    icon: Droplets,
    label: 'Move',
  },
  {
    title: 'Smart Microgrid',
    shortTitle: 'Utility-scale control',
    description: 'Coordinate solar generation, containerized storage and EV charging across a larger site or microgrid.',
    href: '/solutions/smart-microgrid',
    image: IMAGES.microgridHero,
    icon: Grid2X2,
    label: 'Orchestrate',
  },
];
