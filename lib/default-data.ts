import { SITE_EMAIL, SITE_PHONE, SITE_LOCATION } from './site-config';
// Default site content, used as fallback when MongoDB has no data yet

export const defaults: Record<string, unknown> = {
  // Homepage copy. The H1 is headline1 + headline2.
  hero: {
    badge: 'Software and marketing company in Indore',
    headline1: 'Websites, CRM, ERP and AI automation',
    headline2: 'that run your business',
    headline3: '',
    subheadline: 'We build the software and the marketing behind growing businesses. Get a website that brings enquiries, a CRM that follows up, an ERP that tracks your stock, and automation that handles the repeat work.',
    cta1Text: 'Get a written quote',
    cta1Href: '/contact',
    cta2Text: 'See our services',
    cta2Href: '/services',
    // Owner's current figures. 100+ is the lower of the two client counts the old site showed.
    stat1Value: '450+',
    stat1Label: 'Projects',
    stat2Value: '100+',
    stat2Label: 'Clients',
  },

  // Company page number strip. Add only numbers you can prove. Empty = hidden.
  stats: [
    { value: '450+', label: 'Projects' },
    { value: '100+', label: 'Clients' },
  ],

  // Client logos shown with permission. Uploads from the admin panel also work.
  clients: [
    { name: 'AVI-OIL', industry: '', color: '#2B80F0', logo: '/clients/client-01.webp' },
    { name: 'The Brand Ant', industry: '', color: '#2B80F0', logo: '/clients/client-02.webp' },
    { name: 'Trinity Agents', industry: '', color: '#2B80F0', logo: '/clients/client-03.webp' },
    { name: 'Biovikaa Healthcare', industry: '', color: '#2B80F0', logo: '/clients/client-04.webp' },
    { name: '', industry: '', color: '#2B80F0', logo: '/clients/client-05.webp' },
    { name: 'TAKA', industry: '', color: '#2B80F0', logo: '/clients/client-06.webp' },
    { name: 'Netforte', industry: '', color: '#2B80F0', logo: '/clients/client-07.webp' },
    { name: 'The Xtrim Podcast', industry: '', color: '#2B80F0', logo: '/clients/client-08.webp' },
    { name: 'Edition Studio', industry: '', color: '#2B80F0', logo: '/clients/client-09.webp' },
    { name: '', industry: '', color: '#2B80F0', logo: '/clients/client-10.webp' },
    { name: '', industry: '', color: '#2B80F0', logo: '/clients/client-11.webp' },
  ],

  // Per-section show/hide toggles for the homepage. Toggle back on any time from
  // Admin → Testimonials — the content itself is untouched either way.
  sectionVisibility: {
    testimonials: false,
  },

  // Add only real testimonials from clients who agreed to be quoted.
  testimonials: [],

  whyus: [
    { title: 'One team', desc: 'The same team handles planning, design, development and launch. You do not have to coordinate vendors.' },
    { title: 'Built around your work', desc: 'We first learn how your team works today. Then we build the screens and steps to match it.' },
    { title: 'Written quote first', desc: 'You get the scope, price and timeline in writing before any work starts.' },
    { title: 'See progress early', desc: 'We show you working screens in stages, so you can correct things before launch.' },
    { title: 'Connects to your tools', desc: 'We link your new system with WhatsApp, Tally, your website and other tools you already use.' },
    { title: 'Based in Indore', desc: 'Meet us in Indore or work with us online from anywhere in India.' },
  ],

  process: [
    { num: '01', title: 'Tell us the problem', desc: 'Send the form, call or WhatsApp us. Describe what takes too much time or gets missed.' },
    { num: '02', title: 'Get a written quote', desc: 'We ask questions, note your requirements and send the scope, price and timeline.' },
    { num: '03', title: 'Build and review', desc: 'We build in stages. You check each stage and tell us what to change.' },
    { num: '04', title: 'Launch and support', desc: 'We move your data, train your team and go live. We agree the support terms in writing.' },
  ],

  company: {
    aboutTitle: 'About MetLink',
    para1: 'MetLink is a software and marketing company based in Indore, Madhya Pradesh.',
    para2: 'We build websites, custom CRM and ERP software, and WhatsApp and AI automation. We also handle SEO, Google and Meta ads, and social media.',
    para3: 'Most of our work starts with one problem, such as missed follow-ups or stock that does not match. We fix that first and add more only when you need it.',
    mission:  'Help growing businesses spend less time on repeat work and more time on customers.',
    vision:   'Every business we work with should see its leads, orders and stock clearly.',
    approach: 'Understand your work first. Build in small stages. Check results with you.',
    promise:  'Clear scope and price in writing, and honest advice, including when you do not need custom software.',
  },

  values: [
    { title: 'Mission-Driven',       desc: 'Every decision we make is anchored to one goal, measurable results for our clients.' },
    { title: 'Radical Transparency', desc: 'No hidden fees, no smoke and mirrors. You always know exactly where your investment is going.' },
    { title: 'Client-Obsessed',      desc: "Your success is the only metric we care about. We treat every client's business like our own." },
    { title: 'Global Perspective',   desc: 'We bring international best practices and diverse insights to every project we take on.' },
    { title: 'Excellence Always',    desc: "We don't ship mediocre. Every deliverable meets the highest standard of quality." },
    { title: 'Speed & Reliability',  desc: 'Fast execution without cutting corners. We deliver on time, every time.' },
  ],

  // Company milestones. Add only dates and events you can prove. Empty = hidden.
  timeline: [],

  team: [
    { name: 'Jitesh Bawaskar', role: 'Founder', specialty: 'AI Strategy & Business Development', initials: 'JB', color: '#2B80F0' },
  ],

  contact: {
    email: SITE_EMAIL,
    phone: SITE_PHONE,
    location: SITE_LOCATION,
    responseTime: '',
    emailNote: 'Write to us any time',
    phoneNote: 'Call or WhatsApp',
    locationNote: 'By appointment',
  },

  social: {
    twitter:  '#',
    linkedin: '#',
    github:   '#',
    instagram: '#',
  },

  footer: {
    tagline: 'Websites, CRM, ERP, automation and digital marketing. Based in Indore.',
    copyright: 'MetLink (MetlinkAI). All rights reserved.',
    columns: [
      {
        heading: 'Services',
        links: [
          { label: 'Website Development', href: '/services/software-development/website-development' },
          { label: 'Custom CRM', href: '/services/software-development/crm-development' },
          { label: 'Custom ERP', href: '/services/software-development/erp-development' },
          { label: 'Tally Integration', href: '/services/automation-first/tally-integration' },
          { label: 'WhatsApp Automation', href: '/services/automation-first/whatsapp-automation' },
          { label: 'Business Automation', href: '/services/automation-first' },
          { label: 'Digital Marketing',  href: '/services/digital-marketing' },
          { label: 'Software Development', href: '/services/software-development' },
          { label: 'Generative AI',      href: '/services/generative-ai' },
          { label: 'AI and ML',          href: '/services/ai-ml' },
        ],
      },
      {
        heading: 'Industries',
        links: [
          { label: 'Finance',     href: '/industries/finance' },
          { label: 'Healthcare',  href: '/industries/healthcare' },
          { label: 'Retail',      href: '/industries/retail' },
          { label: 'Manufacturing', href: '/industries/manufacturing' },
          { label: 'Logistics',   href: '/industries/logistics' },
        ],
      },
      {
        heading: 'Resources',
        links: [
          { label: 'Blog',    href: '/blog' },
          { label: 'All services', href: '/services' },
        ],
      },
      {
        heading: 'Company',
        links: [
          { label: 'About Us',         href: '/company' },
          { label: 'Software Company in Indore', href: '/software-company-indore' },
          { label: 'Contact',          href: '/contact' },
          { label: 'Privacy Policy',   href: '/privacy' },
          { label: 'Terms of Service', href: '/terms' },
          { label: 'Cookie Policy',    href: '/cookies' },
        ],
      },
    ],
  },

  'blog-categories': ['AI & Automation', 'Digital Marketing', 'Creative Media', 'Software Development'],

  'automation-first': {
    title: 'Automation Services',
    subtitle: 'Connect your tools, remove manual busywork, and let intelligent workflows and AI agents run your operations around the clock.',
    videos: ['/automation/automation-sample.mp4'],
    sections: [
      {
        name: 'Workflow & Process Automation',
        items: [
          { name: 'Workflow Automation', image: '' },
          { name: 'RPA & Process Bots', image: '' },
          { name: 'Document Processing', image: '' },
          { name: 'Approval Flows', image: '' },
        ],
      },
      {
        name: 'AI & Sales Automation',
        items: [
          { name: 'AI Agents & Assistants', image: '' },
          { name: 'CRM & Sales Automation', image: '' },
          { name: 'Marketing Automation', image: '' },
          { name: 'Lead Enrichment', image: '' },
        ],
      },
    ],
  },
};
