export type ProductSub = { name: string; specs: string; desc: string };
export type Product = { id: string; eyebrow: string; title: string; tagline: string; range: string; desc: string; subProducts: ProductSub[] };

export const products: Product[] = [
  {
    id: 'solar',
    eyebrow: '01 / GENERATE',
    title: 'Solar Power Plants',
    tagline: 'Solar for rooftops and larger sites.',
    range: '3 kW — 1 MW+',
    desc: 'We plan and install rooftop and ground-mounted solar PV systems, from home projects to larger commercial and utility sites. System size and design depend on the property, power use and available space.',
    subProducts: [
      { name: 'Rooftop Solar (Residential)', specs: '3 kW – 30 kW', desc: 'Rooftop systems sized for homes.' },
      { name: 'Rooftop Solar (Industrial)', specs: '5 kW – 500 kW', desc: 'Solar for factory and commercial rooftops.' },
      { name: 'Ground-Mounted Solar', specs: '1 MW and above', desc: 'Larger solar plants for utility and industrial sites.' },
    ],
  },
  {
    id: 'lithium',
    eyebrow: '02 / STORE',
    title: 'Energy Storage Systems (ESS)',
    tagline: 'Battery storage for backup and energy management.',
    range: '5 kWh — 500+ kWh',
    desc: 'Battery options for homes, businesses and larger sites. A storage system can keep energy for later use and provide backup during an outage; the right setup depends on your loads, backup needs and site.',
    subProducts: [
      { name: 'Wall-Mounted ESS', specs: '5 kWh – 20 kWh', desc: 'Wall-mounted battery options for homes.' },
      { name: 'Trolley-Type ESS', specs: '30 kWh – 500 kWh', desc: 'Cabinet and trolley systems for commercial and industrial sites.' },
      { name: 'Containerized ESS', specs: '500+ kWh', desc: 'Container-based storage for larger energy projects.' },
    ],
  },
  {
    id: 'ev',
    eyebrow: '03 / DRIVE',
    title: 'EV Charging Infrastructure',
    tagline: 'AC and DC chargers for homes, sites and fleets.',
    range: '7.4 kW — 240 kW',
    desc: 'AC and DC chargers for homes, workplaces, public charging sites and fleets. Available power ranges from 7.4 kW to 240 kW. Charger features and software options depend on the model and project.',
    subProducts: [
      { name: 'AC EV Chargers', specs: '7.4 kW – 22 kW', desc: 'AC charging for homes, workplaces and shared parking areas.' },
      { name: 'DC Fast EV Chargers', specs: '30 kW – 240 kW', desc: 'Higher-power charging options for public sites and fleet depots.' },
    ],
  },
];

