export type FAQ = { question: string; answer: string };

export type Product = {
  slug: string;
  series: string;
  name: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  columns?: string[];
  models?: { name: string; values: string[] }[];
  features: { heading: string; text: string }[];
  applications: string[];
  case: { title: string; text: string };
  faq: FAQ[];
};

export const products: Product[] = [
  {
    slug: 'lq-s',
    series: 'LQ-S Series',
    name: 'Automatic Water Softeners',
    summary: 'Remove hardness and reduce scale in boilers, heat exchangers and cooling towers.',
    description: 'The LQ-S Series removes calcium and magnesium ions from feed water to help prevent scale in boilers, heat exchangers and cooling towers.',
    image: '/images/lq-s.webp',
    imageAlt: 'Illustration of two blue industrial water-softener vessels and a brine tank',
    columns: ['Flow rate', 'Inlet hardness', 'Outlet hardness', 'Control mode'],
    models: [
      { name: 'LQ-S2', values: ['2 m³/h', '≤ 8 mmol/L', '≤ 0.03 mmol/L', 'Time or flow based'] },
      { name: 'LQ-S5', values: ['5 m³/h', '≤ 8 mmol/L', '≤ 0.03 mmol/L', 'Time or flow based'] },
      { name: 'LQ-S10', values: ['10 m³/h', '≤ 8 mmol/L', '≤ 0.03 mmol/L', 'Flow based'] },
    ],
    features: [
      { heading: 'Continuous soft water', text: 'Two alternating tanks can supply soft water 24 hours a day.' },
      { heading: 'Automatic regeneration', text: 'The regeneration cycle runs without an operator on standby.' },
    ],
    applications: ['Industrial boiler feedwater', 'HVAC circulation water', 'Laundry and washing water'],
    case: { title: 'Food and beverage plant · Wuxi', text: 'A food and beverage plant used an LQ-S10 softener and an LQ-RO3 purification system to address production-line scale. Equipment maintenance was needed about 50% less often in this installation.' },
    faq: [{ question: 'How does water softening differ from reverse osmosis?', answer: 'Softening removes calcium and magnesium to reduce scaling while leaving other dissolved salts in the water. Reverse osmosis removes most dissolved salts and produces water of higher purity. The right system depends on how the water will be used.' }],
  },
  {
    slug: 'lq-ro',
    series: 'LQ-RO Series',
    name: 'Reverse Osmosis Systems',
    summary: 'Produce purified water for electronics, pharmaceutical and food production.',
    description: 'The LQ-RO Series uses reverse osmosis membranes to remove dissolved salts and other contaminants. The available models produce 1–10 t/h of purified water with salt rejection of at least 97%, depending on the model.',
    image: '/images/lq-ro.webp',
    imageAlt: 'Illustration of a reverse osmosis skid with horizontal membrane housings and pipework',
    columns: ['Water output', 'Salt rejection', 'Recovery rate', 'Power'],
    models: [
      { name: 'LQ-RO1', values: ['1 t/h', '≥ 97%', '60–75%', '2.2 kW'] },
      { name: 'LQ-RO3', values: ['3 t/h', '≥ 97%', '60–75%', '4 kW'] },
      { name: 'LQ-RO10', values: ['10 t/h', '≥ 98%', '70–75%', '11 kW'] },
    ],
    features: [
      { heading: 'PLC automation', text: 'A programmable logic controller runs the system with a touchscreen interface.' },
      { heading: 'Online conductivity monitoring', text: 'The system alerts operators when measured water quality falls outside the required range.' },
      { heading: 'Optional EDI module', text: 'Electrodeionization (EDI) can be added to produce ultrapure water.' },
    ],
    applications: ['Electronic component cleaning', 'Pharmaceutical preparation', 'Food and beverage production water', 'Laboratory water'],
    case: { title: 'Electronics manufacturer · Kunshan', text: 'Two LQ-RO10 systems with EDI provided ultrapure water at a resistivity of ≥ 15 MΩ·cm. The installation had operated steadily for four years when the case was reported.' },
    faq: [{ question: 'How often should reverse osmosis membranes be replaced?', answer: 'Under normal operation and with proper maintenance, reverse osmosis membranes generally need replacement every 2–3 years. The interval depends on feedwater quality.' }],
  },
  {
    slug: 'lq-d',
    series: 'LQ-D Series',
    name: 'Smart Chemical Dosing Systems',
    summary: 'Control chemical dosing with live measurements from circulating water.',
    description: 'The LQ-D Series automatically doses scale inhibitors, corrosion inhibitors and biocides based on measurements from circulating water.',
    image: '/images/lq-d.webp',
    imageAlt: 'Illustration of a chemical-dosing skid with tanks, metering pumps and control panel',
    features: [
      { heading: 'Water quality monitoring', text: 'Measures pH, conductivity and oxidation-reduction potential (ORP) online.' },
      { heading: 'Automatic dose adjustment', text: 'Adjusts chemical dosing based on water quality data. The supplied product material reports about 20% lower chemical use compared with manual dosing.' },
      { heading: 'Remote access and alerts', text: 'View system data remotely in a mobile app or web browser and receive alerts.' },
      { heading: 'Data history', text: 'Stores up to 3 years of data and supports report export.' },
    ],
    applications: ['HVAC cooling water', 'Industrial recirculating cooling systems'],
    case: { title: 'Commercial complex · Suzhou', text: 'An LQ-D installation automated chemical dosing for the central HVAC cooling system and reduced annual chemical costs by about CNY 30,000 at this site.' },
    faq: [{ question: 'Is a trial available for the LQ-D system?', answer: 'The LQ-D smart chemical dosing system is available for a 30-day trial. For other equipment, a visit to an existing installation can be arranged.' }],
  },
];

export const productPath = (slug: string) => `/products/${slug}/`;
