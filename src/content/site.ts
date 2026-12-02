/**
 * ALL SITE COPY LIVES HERE.
 *
 * Edit the text between quotes and save. You do not need to touch any
 * component. Keep the structure (keys, brackets, commas) as it is.
 * Do not add claims, numbers or testimonials that have not been verified.
 */

export const contact = {
  email: 'requirements@solkrit.in',
  phoneDisplay: '8639133508',
  phoneHref: 'tel:8639133508',
  location: 'Bengaluru, India',
} as const;

export const meta = {
  siteName: 'Solkrit',
  url: 'https://www.solkrit.in/',
  title: 'Solkrit | Hardware, firmware, mechanical, software and AI product development',
  description:
    'Solkrit is a Bengaluru team that takes hardware products from idea to launch and beyond: PCB design, firmware, mechanical, manufacturing, software and AI under one roof.',
} as const;

export const nav = {
  links: [
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Founder', href: '#founder' },
    { label: 'Process', href: '#process' },
    { label: 'MediOS', href: '#medios' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],
  cta: { label: 'Start a project', href: `mailto:${contact.email}?subject=New%20project` },
} as const;

export const hero = {
  title: 'From idea to launch, and beyond.',
  sub: 'Hardware, firmware, mechanical, software and AI under one team.',
  chips: ['Full Product Development', 'Post-Sales Support', 'Engineering as a Service'],
  primaryCta: { label: 'Tell us what you are building', href: '#contact' },
  figureCaption: 'Fig. 01 / Multilayer PCB stack, exploded view',
} as const;

/**
 * Numbers strip. `value` is what counts up; `prefix`/`suffix` stay fixed.
 * Only verified facts.
 */
export const stats = [
  { prefix: '4-', value: 6, decimals: 0, suffix: '', label: 'PCB layers', note: 'Heavy copper, impedance control, DFM' },
  { prefix: '', value: 300, decimals: 0, suffix: 'A', label: 'Class motor controller delivered', note: '' },
  { prefix: '<', value: 0.05, decimals: 2, suffix: ' °C', label: 'Steady-state error', note: 'Pet-tech temperature sensing' },
  { prefix: '', value: 6, decimals: 0, suffix: '', label: 'Disciplines in one team', note: 'Hardware, firmware, mechanical, manufacturing, software, AI' },
  { prefix: '', value: 14, decimals: 0, suffix: ' days', label: 'MediOS free trial', note: '' },
] as const;

export const about = {
  index: '01',
  title: 'Who we are',
  lead: 'Solkrit is one team that can take a product from idea to launch, keep it running afterwards, or supply the skills a company is missing.',
  body: 'Most hardware products need five or six specialists: a PCB designer, a firmware engineer, a mechanical designer, a backend developer, someone to manage manufacturing. Hiring them takes months and costs more than most early companies can carry. At Solkrit they sit in one team, so your product is designed as a whole and not as parts that have to be stitched together later.',
} as const;

export interface EngagementModel {
  id: string;
  name: string;
  billing: string;
  summary: string;
  groups: { label: string; items: string[] }[];
  pricing: string;
}

export const engagement = {
  index: '02',
  title: 'How to work with us',
  models: [
    {
      id: 'full',
      name: 'Full Product Development',
      billing: 'One-time fee',
      summary: 'We take your idea all the way to a finished product.',
      groups: [
        {
          label: 'Includes',
          items: ['Ideation and requirements', 'Prototyping', 'Hardware and software development', 'Testing', 'Packaging'],
        },
        {
          label: 'Built for',
          items: [
            'Founders who want to focus on sales and fundraising',
            'Non-technical founders with a product idea and no engineering team',
          ],
        },
        {
          label: 'What you get',
          items: [
            'A tested, packaged product and the complete design files behind it: schematics, PCB layout, firmware, enclosure models and bill of materials.',
          ],
        },
      ],
      pricing: 'Contact us',
    },
    {
      id: 'support',
      name: 'Post-Sales Support',
      billing: 'Annual maintenance contract',
      summary: 'After launch, we keep the product running: servicing, updates and fixes.',
      groups: [
        { label: 'Covers', items: ['Servicing', 'Updates', 'Fixes'] },
        {
          label: 'Yearly fee',
          items: ['Depends on the product, the number of devices and how widely it is used.'],
        },
      ],
      pricing: 'Contact us',
    },
    {
      id: 'eaas',
      name: 'Engineering as a Service',
      billing: 'Monthly fee, under an MoU',
      summary:
        "We assign a dedicated Solkrit engineer, team, or part of the team to all of your company's projects, backed by the whole team.",
      groups: [
        {
          label: 'Why it works',
          items: [
            "A full team's expertise for about the cost of one salary",
            'No hiring delays',
            'Scales up or down as your projects change',
          ],
        },
      ],
      pricing: 'Contact us',
    },
  ] satisfies EngagementModel[],
  oneOffTitle: 'Need just one piece?',
  oneOff: ['PCB design', '3D design', 'Prototyping', 'Landing pages', 'AI bots', 'Manufacturing consulting'],
} as const;

export interface Capability {
  id: string;
  label: string;
  size: 'large' | 'medium' | 'wide';
  rows: { label: string; tags: string[] }[];
}

export const capabilities = {
  index: '03',
  title: 'Capabilities',
  items: [
    {
      id: 'hardware',
      label: 'Hardware',
      size: 'large',
      rows: [
        { label: 'PCB layout', tags: ['KiCad', 'Altium', '4 to 6 layers', 'Heavy copper', 'Impedance control', 'DFM checks'] },
        { label: 'Schematics', tags: ['Schematic capture', 'Component sourcing'] },
        { label: 'Power', tags: ['Motor controllers', 'Battery management', 'Power supplies'] },
        { label: 'RF', tags: ['NFC', 'BLE', 'LTE', 'GPS', 'Antennas'] },
        { label: 'Analog', tags: ['Analog circuits', 'Sensor circuits'] },
        { label: 'Reviews', tags: ['Signal integrity', 'Power integrity'] },
      ],
    },
    {
      id: 'firmware',
      label: 'Firmware',
      size: 'medium',
      rows: [
        { label: 'MCU', tags: ['STM32', 'Motor control', 'ESP32', 'FreeRTOS', 'OTA updates', 'nRF52840', 'BLE'] },
        { label: 'Connectivity', tags: ['Cellular', 'IoT', 'MQTT'] },
        { label: 'Industrial', tags: ['Modbus', 'SCADA'] },
        { label: 'Test', tags: ['Test firmware', 'Simulators'] },
      ],
    },
    {
      id: 'mechanical',
      label: 'Mechanical and Manufacturing',
      size: 'medium',
      rows: [
        { label: 'Enclosures', tags: ['SolidWorks', 'Fusion', 'IP68 sealing', 'Wearables'] },
        { label: 'Fabrication', tags: ['CNC', 'Sheet metal', 'DFM', '3D printing', 'Rapid prototypes', 'Thermal design'] },
        { label: 'Supply', tags: ['Sourcing from China', 'Major distributors'] },
        { label: 'Production', tags: ['Test jigs', 'Assembly-house coordination', 'Quality checks'] },
      ],
    },
    {
      id: 'software',
      label: 'Software and AI',
      size: 'wide',
      rows: [
        { label: 'Backend', tags: ['Python', 'Node', 'APIs'] },
        { label: 'Web', tags: ['React', 'Next.js', 'Dashboards', 'Websites'] },
        { label: 'Mobile', tags: ['Flutter', 'React Native', 'Bluetooth'] },
        { label: 'AI', tags: ['LLM pipelines', 'Sensor data processing'] },
        { label: 'Business', tags: ['CRM'] },
      ],
    },
  ] satisfies Capability[],
} as const;

export type GlyphName = 'motor' | 'coil' | 'gateway' | 'radio' | 'gps' | 'thermal';

export interface Project {
  index: string;
  /** Short category shown top-left on the card. */
  label: string;
  title: string;
  keyNumber?: string;
  body: string;
  stack: string[];
  glyph: GlyphName;
}

export const work = {
  index: '04',
  title: 'Selected work',
  note: 'Client names withheld',
  projects: [
    {
      index: '01',
      label: 'Power electronics',
      title: 'High-current motor controller',
      keyNumber: '300A class',
      body: 'A VESC-based three-phase ESC for high-power RC aircraft. 6-layer PCB with heavy copper, thermal via strategy into the enclosure, Bluetooth LE configuration, CNC aluminium housing. Planned for volume production.',
      stack: ['VESC', 'Three-phase ESC', '6-layer PCB', 'Heavy copper', 'BLE', 'CNC aluminium'],
      glyph: 'motor',
    },
    {
      index: '02',
      label: 'RF and NFC',
      title: 'Thin-card NFC and BLE device',
      body: 'Redesign of an open-source NFC emulator into a credit-card-thin form. Custom antenna matching, detachable battery section, nRF52840 based.',
      stack: ['nRF52840', 'NFC', 'BLE', 'Antenna matching'],
      glyph: 'coil',
    },
    {
      index: '03',
      label: 'Industrial',
      title: 'Industrial SCADA gateway',
      body: 'Reads plant sensor data from a PLC over Modbus TCP and sends it as signed JSON to a government portal over REST. Hardware and software supplied.',
      stack: ['PLC', 'Modbus TCP', 'REST', 'Signed JSON'],
      glyph: 'gateway',
    },
    {
      index: '04',
      label: 'IoT gateway',
      title: 'Modbus RTU to MQTT gateway',
      body: 'ESP32 gateway with LTE fallback, over-the-air updates through a cellular modem, analog inputs, a web dashboard and simulators for testing.',
      stack: ['ESP32', 'Modbus RTU', 'MQTT', 'LTE', 'OTA'],
      glyph: 'radio',
    },
    {
      index: '05',
      label: 'Tracking',
      title: 'GPS livestock tracker',
      body: 'LTE and GPS collar with an internal antenna, dual Li-ion cells and an IP68/IP69K enclosure with a through-tunnel strap.',
      stack: ['LTE', 'GPS', 'Li-ion', 'IP68/IP69K'],
      glyph: 'gps',
    },
    {
      index: '06',
      label: 'Sensing R&D',
      title: 'Pet-tech sensing R&D',
      keyNumber: '<0.05 °C',
      body: 'Wearable temperature sensing with a fur thermal-resistance algorithm and Kalman filtering (under 0.05 °C steady-state error), plus heart-rate sensing research across several modalities.',
      stack: ['Kalman filter', 'Temperature sensing', 'Heart-rate research', 'Wearable'],
      glyph: 'thermal',
    },
  ] satisfies Project[],
  alsoTitle: 'Also delivered',
  also: [
    'STM32 Nucleo lab shield',
    'Logistics tracking PCB (ESP32-S3 with LoRa)',
    'VFD and smart insole development scoping',
    'Firmware for a water-tech startup',
    'Client websites',
    'A CRM for pet businesses',
  ],
} as const;

export const founder = {
  index: '05',
  title: 'Founder',
  photo: 'https://www.solkrit.in/founder.jpg',
  photoAlt: 'Portrait of Dhanesh Baheti, founder of Solkrit',
  caption: 'Dhanesh Baheti, Founder, Solkrit.',
  bio: 'Dhanesh has been building electronics since Grade 6, starting with circuits and microcontrollers and growing into the design and delivery of real hardware products. He has built several successful products, and several of them have been featured on Shark Tank India, Season 5. Solkrit brings that same hands-on approach to every client, from the first schematic through to a packaged product.',
  facts: ['Building electronics since Grade 6', 'Several products taken to market', 'Featured on Shark Tank India, Season 5'],
} as const;

export const process = {
  index: '06',
  title: 'Process',
  steps: [
    { name: 'Understand', body: 'We agree on what the product must do, for whom, and at what cost.' },
    { name: 'Design', body: 'Schematic, PCB, enclosure and firmware architecture, with DFM checks before anything is built.' },
    { name: 'Prototype', body: 'First units built and tested against the agreed requirements.' },
    { name: 'Refine', body: 'Fix, retest and prepare for production.' },
    { name: 'Launch', body: 'Packaging, sourcing and assembly coordination.' },
    { name: 'Support', body: 'Updates, servicing and fixes after launch.' },
  ],
  closing: 'Scope and numbers are agreed in writing before work begins.',
} as const;

export const medios = {
  index: '07',
  title: 'MediOS',
  status: 'Launching soon',
  lead: 'One system for patients, doctors, staff and money, built for how Indian hospitals actually run.',
  chips: ['Patient records', 'Easy Booking', 'Billing and GST', 'ABDM linking'],
  plansLabel: 'Plans',
  plansRange: '₹499/- to ₹15,999/-',
  tiers: ['Starter', 'Growth', 'Pro'],
  trial: '14-day free trial',
  cta: { label: 'Get early access', href: `mailto:${contact.email}?subject=MediOS%20early%20access` },
} as const;

export const faq = {
  index: '08',
  title: 'FAQ',
  items: [
    {
      q: 'Can I buy just one service?',
      a: `Yes. Alongside the three engagement models we take on one-off projects: ${engagement.oneOff.join(', ').toLowerCase()}.`,
    },
    {
      q: 'What do I receive at the end of a full product project?',
      a: 'A tested, packaged product and the complete design files behind it: schematics, PCB layout, firmware, enclosure models and bill of materials.',
    },
    {
      q: 'How is pricing decided?',
      a: 'Contact us with what you are building. Scope and numbers are agreed in writing before work begins. For Post-Sales Support, the yearly fee depends on the product, the number of devices and how widely it is used.',
    },
    {
      q: 'Do I need a full-time hire?',
      a: 'No. With Engineering as a Service we assign a dedicated Solkrit engineer, team, or part of the team to your projects under an MoU, for a monthly fee, backed by the whole team.',
    },
    {
      q: 'Which platforms and tools do you work with?',
      a: 'KiCad and Altium for PCB layout; STM32, ESP32 with FreeRTOS, and nRF52840 for firmware; MQTT, Modbus and SCADA for connectivity; SolidWorks and Fusion for enclosures; Python and Node for backends; React and Next.js for dashboards and websites; Flutter and React Native for mobile apps; and AI and LLM pipelines and sensor data processing.',
    },
  ],
} as const;

export const contactSection = {
  index: '09',
  title: 'Tell us what you are building.',
  intro: 'Send a short brief. It opens in your email app, addressed to us, ready to send.',
  form: {
    nameLabel: 'Your name',
    companyLabel: 'Company',
    needLabel: 'What you need',
    needOptions: [
      'Full Product Development',
      'Post-Sales Support',
      'Engineering as a Service',
      'One-off project',
    ],
    needPlaceholder: 'Select one',
    descriptionLabel: 'What are you building?',
    descriptionHint: 'Two or three lines is enough.',
    submit: 'Compose email',
    subject: 'Project brief',
    sentNote: `Your email app should open now. If it does not, write to ${contact.email}.`,
  },
  directLabel: 'Or reach us directly',
} as const;

export const footer = {
  tagline: 'From idea to launch, and beyond.',
  copyright: '© Solkrit',
  backToTop: 'Back to top',
} as const;
