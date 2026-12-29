// Text for the main service pages. One page, one main topic.
// Only state things that are true of MetLink: no client names, numbers, prices,
// timelines or results unless they can be proved.

import type { BreadcrumbItem } from './schema';

interface Block { title: string; desc: string }

export interface LandingContent {
  path: string;
  crumbs: BreadcrumbItem[];
  category: string;
  serviceName: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  whatsappText: string;
  featuresTitle: string;
  features: Block[];
  situationsTitle: string;
  situations: Block[];
  sections: { title: string; paragraphs: string[]; bullets?: string[] }[];
  stepsTitle: string;
  steps: Block[];
  toolsTitle: string;
  tools: string[];
  faqs: { q: string; a: string }[];
  related: { label: string; href: string }[];
  /** Slugs of published articles. Unpublished ones are skipped. */
  articles: string[];
  formTitle: string;
}

const home = { name: 'Home', path: '/' };
const services = { name: 'Services', path: '/services' };
const software = { name: 'Software Development', path: '/services/software-development' };
const automation = { name: 'Business Automation', path: '/services/automation-first' };

const links = {
  website: { label: 'Website development', href: '/services/software-development/website-development' },
  crm: { label: 'Custom CRM development', href: '/services/software-development/crm-development' },
  erp: { label: 'Custom ERP software', href: '/services/software-development/erp-development' },
  tally: { label: 'Tally integration', href: '/services/automation-first/tally-integration' },
  whatsapp: { label: 'WhatsApp automation', href: '/services/automation-first/whatsapp-automation' },
  automation: { label: 'Business automation', href: '/services/automation-first' },
  marketing: { label: 'Digital marketing', href: '/services/digital-marketing' },
  seo: { label: 'Search engine optimisation', href: '/services/digital-marketing/seo' },
  indore: { label: 'Software company in Indore', href: '/software-company-indore' },
  mobileWeb: { label: 'Web application development', href: '/services/software-development/web-application-development' },
};

const websiteDevelopment: LandingContent = {
  path: links.website.href,
  crumbs: [home, services, software, { name: 'Website Development', path: links.website.href }],
  category: 'Software Development',
  serviceName: 'Website Development',
  metaTitle: 'Website Development Company in Indore',
  metaDescription: 'Fast business and ecommerce websites, built to be found on Google and bring enquiries. Tell us what you need and get a written quote.',
  h1: 'Website development company in Indore',
  intro: 'For business owners whose website looks old, loads slowly or brings no enquiries. We design and build websites that explain what you sell, show up on Google and make it easy to contact you.',
  whatsappText: "Hi MetLink, I'd like a quote for a website.",
  featuresTitle: 'What you get',
  features: [
    { title: 'Pages that sell', desc: 'We plan each page around what your buyer wants to know: what you offer, why you, how it works and how to reach you.' },
    { title: 'Design for phones first', desc: 'Most visitors come on a phone. Text stays readable, buttons are easy to tap and nothing spills off the screen.' },
    { title: 'Fast loading', desc: 'Compressed images, light code and good hosting, so visitors do not leave while the page is still loading.' },
    { title: 'Ready for Google', desc: 'Clear headings, page titles, descriptions, sitemap and structured data. Search Console is set up so you can see your searches.' },
    { title: 'Enquiry tools', desc: 'Contact forms, WhatsApp and call buttons, and email alerts, so a lead does not sit unnoticed.' },
    { title: 'Easy editing', desc: 'An admin panel to change text, images and blog posts without calling a developer for every small change.' },
  ],
  situationsTitle: 'When a business needs a new website',
  situations: [
    { title: 'You depend on referrals', desc: 'People hear your name, search for it and find little. A clear website gives them a reason to call.' },
    { title: 'Your ads get clicks, not calls', desc: 'The landing page is slow or confusing. A focused page with one clear action helps you see which ads work.' },
    { title: 'You want to sell online', desc: 'You take orders on calls and chats and want a proper catalogue, cart and online payment.' },
  ],
  sections: [
    {
      title: 'Website design company for business and service websites',
      paragraphs: [
        'Good design is not decoration. It helps a visitor understand your business in a few seconds and take the next step. We start with your content and your buyer, then design the screens.',
        'As a website design company we use your logo and colours. If you do not have them yet, we can help with brand identity first. You see the design before development starts, so changes are made early and cheaply.',
      ],
    },
    {
      title: 'Ecommerce website development',
      paragraphs: [
        'An online store needs more than product photos. It must handle stock, payments, shipping and returns without extra work for your team.',
        'We build stores on ready platforms such as Shopify when your needs are standard. We build a custom store when your pricing, ordering or approval rules do not fit a ready platform. We tell you which one suits you, with reasons.',
      ],
      bullets: [
        'Product catalogue with categories, search and filters',
        'UPI, card and net banking payments through a payment gateway',
        'Order updates on WhatsApp, SMS or email',
        'Stock and billing sync with Tally or your ERP',
        'Policy pages for shipping, returns and privacy',
      ],
    },
    {
      title: 'What decides website development cost',
      paragraphs: [
        'Two websites with the same number of pages can cost very different amounts. We give you a written quote after we understand the work. These things change the price:',
      ],
      bullets: [
        'Number of page designs, not only number of pages',
        'Who writes the content and supplies photos',
        'Custom features such as booking, login, calculators or dashboards',
        'Online selling: products, payments, shipping and returns',
        'Connections to CRM, ERP, Tally or WhatsApp',
        'Moving content and keeping search rankings from your old site',
      ],
    },
  ],
  stepsTitle: 'How a website project runs',
  steps: [
    { title: 'Goals and pages', desc: 'We note who your buyers are, what they search for and which pages you need. You get a written scope and quote.' },
    { title: 'Content and design', desc: 'We draft the page text with you and design the key screens for phone and desktop. You approve them.' },
    { title: 'Build and test', desc: 'We build the pages, forms and connections, and test on common phones and browsers.' },
    { title: 'Launch and hand over', desc: 'We connect your domain, redirect old links, set up tracking and Search Console, and show you how to edit.' },
  ],
  toolsTitle: 'Tools your website can connect to',
  tools: ['WhatsApp Business', 'Google Analytics 4', 'Google Search Console', 'Google Business Profile', 'Meta Pixel', 'Razorpay and other payment gateways', 'Shopify', 'Your CRM', 'Tally'],
  faqs: [
    { q: 'How much does a website cost?', a: 'It depends on the number of page designs, features, content and whether you sell online. Tell us what you need and we send a written quote with the scope, so you know what is included.' },
    { q: 'How long will it take?', a: 'It depends on the scope and how quickly content and approvals come in. We write the timeline in the quote and tell you what we need from your side to keep it.' },
    { q: 'Will my website rank on Google?', a: 'No one can promise a position. We build the technical base well: speed, mobile layout, clear headings and structured data. Ranking also depends on your content, competition and reviews. Ongoing SEO is a separate service.' },
    { q: 'I already have a website. Can you redo it without losing traffic?', a: 'Yes, we can redesign it. We list your current pages, keep the useful content and add permanent redirects for any link that changes. This protects what Google already knows about your site.' },
    { q: 'Who provides the domain and hosting?', a: 'You can use what you have, or we help you buy them in your business name. Domain and hosting renewals are billed by those providers, and we tell you about them before you start.' },
    { q: 'Can the website send leads to our CRM or WhatsApp?', a: 'Yes. A form can create a lead in your CRM, alert a salesperson and send the visitor a confirmation. We check this with test enquiries before launch.' },
  ],
  related: [links.seo, links.whatsapp, links.crm, links.marketing, links.indore],
  articles: ['performance-marketing-roas-guide', 'whatsapp-ai-chatbot-customer-support'],
  formTitle: 'Ask for a website quote',
};

const crmDevelopment: LandingContent = {
  path: links.crm.href,
  crumbs: [home, services, software, { name: 'Custom CRM Development', path: links.crm.href }],
  category: 'Software Development',
  serviceName: 'Custom CRM Development',
  metaTitle: 'Custom CRM Development Company in India',
  metaDescription: 'A CRM built around how your team sells: leads, follow-ups, WhatsApp, quotations and reports in one place. Talk to us for a free consultation.',
  h1: 'Custom CRM development company in India',
  intro: 'For sales teams that track leads in Excel, notebooks and personal WhatsApp chats. We build a CRM around your sales steps, so every enquiry has an owner and a next follow-up date.',
  whatsappText: "Hi MetLink, I'd like to discuss a CRM.",
  featuresTitle: 'What your CRM includes',
  features: [
    { title: 'All leads in one list', desc: 'Website forms, ad leads, calls and WhatsApp enquiries reach one place, with the source marked.' },
    { title: 'Your own sales stages', desc: 'Stages match how you sell, such as enquiry, site visit, sample, quotation, negotiation and order.' },
    { title: 'Follow-up reminders', desc: 'Each salesperson sees who to call today and what is overdue. Managers see leads with no next step.' },
    { title: 'Quotations', desc: 'Make a quotation from your price list, send it as a PDF and see which version the customer has.' },
    { title: 'Roles and permissions', desc: 'A salesperson sees their leads. A manager sees the team. Exports and price changes can be restricted.' },
    { title: 'Reports you will read', desc: 'Leads by source, stage and person, quotations pending and reasons for lost deals.' },
  ],
  situationsTitle: 'When a custom CRM helps',
  situations: [
    { title: 'Leads go cold', desc: 'Enquiries arrive from many places and some are never called back. One list with owners and reminders shows each gap.' },
    { title: 'A salesperson leaves', desc: 'Their customer history is in their phone. In a CRM the notes, quotations and next steps stay with the company.' },
    { title: 'Ready CRM does not fit', desc: 'Your process has dealers, site visits, samples or approvals that a standard product handles with workarounds.' },
  ],
  sections: [
    {
      title: 'CRM for sales teams',
      paragraphs: [
        'A CRM works only if the team uses it. We keep daily screens short: today’s follow-ups, new leads and one-tap call or message. Field staff can update a lead from their phone.',
        'Managers get a simple view of the pipeline: what is new, what is stuck and what is likely to close. You decide the fields, and we remove the ones nobody fills in.',
      ],
    },
    {
      title: 'CRM with WhatsApp',
      paragraphs: [
        'Many Indian buyers reply on WhatsApp first. Using the WhatsApp Business Platform, your CRM can record a new chat as a lead, send approved messages and remind the customer about a visit or payment.',
        'Messages that start a conversation need templates approved by Meta, and Meta charges for messages by category. Customers should have agreed to hear from you. We set up the templates and opt-in step with you.',
      ],
    },
    {
      title: 'Custom CRM or a ready product?',
      paragraphs: [
        'A ready product is often the right choice for a small team with a simple process. You pay per user each month and start quickly. A custom CRM makes sense when your steps are unusual, you have many users, or the CRM must work closely with your ERP, Tally or website.',
        'We will tell you if a ready product will do. We can also connect or extend one you already pay for.',
      ],
    },
  ],
  stepsTitle: 'How a CRM project runs',
  steps: [
    { title: 'Map your sales process', desc: 'We sit with your sales team, list lead sources and write down each stage and hand-over.' },
    { title: 'Screens and quote', desc: 'We sketch the main screens and reports. You get a written scope, price and timeline.' },
    { title: 'Build in stages', desc: 'Leads and follow-ups first, so the team can try them. Quotations, WhatsApp and reports come next.' },
    { title: 'Move data and train', desc: 'We import your Excel sheets, remove duplicates, train each role and support the first weeks of use.' },
  ],
  toolsTitle: 'Tools your CRM can connect to',
  tools: ['WhatsApp Business Platform', 'Website and landing page forms', 'Meta lead ads', 'Google Ads', 'Tally', 'Your ERP', 'Email', 'Payment gateways', 'Cloud telephony'],
  faqs: [
    { q: 'How much does a custom CRM cost?', a: 'The price depends on the number of modules, user roles, reports and tools to connect. We send a written quote after understanding your process. Hosting and WhatsApp message charges are separate running costs, and we list them.' },
    { q: 'Can you move our existing data from Excel?', a: 'Yes. We map your columns to CRM fields, clean obvious duplicates and import a test batch first. You check it before the full import.' },
    { q: 'Will it work on mobile?', a: 'Yes. The CRM opens in a phone browser and the daily screens are designed for it. A separate mobile app can be quoted if you need offline use or device features.' },
    { q: 'How is customer data protected?', a: 'Your data remains yours. Each user has their own login and sees only what their role allows. We agree on backups, hosting location and access rules with you in writing before launch.' },
    { q: 'Can the CRM connect with Tally?', a: 'Often, yes. For example, a won order can create a ledger or sales voucher, and outstanding balances can be shown to the salesperson. We first check your Tally version and how your data is set up.' },
    { q: 'What if our process changes later?', a: 'Stages, fields and reports can be changed. Small changes can be covered in a support arrangement, and bigger additions are quoted separately.' },
  ],
  related: [links.whatsapp, links.erp, links.tally, links.automation, links.website],
  articles: ['ai-lead-qualification-follow-up-automation', 'ai-workflow-automation-guide-2026'],
  formTitle: 'Get a free CRM consultation',
};

const erpDevelopment: LandingContent = {
  path: links.erp.href,
  crumbs: [home, services, software, { name: 'Custom ERP Software', path: links.erp.href }],
  category: 'Software Development',
  serviceName: 'Custom ERP Software Development',
  metaTitle: 'Custom ERP Software Development in India',
  metaDescription: 'ERP for manufacturers, traders and service firms. Manage stock, purchase, production, dispatch and billing in one system that works with Tally.',
  h1: 'Custom ERP software for manufacturers, traders and growing companies',
  intro: 'If your stock is in Excel, orders are on WhatsApp and accounts are in Tally, nobody sees the full picture. We build one system around the way you already work, so each entry is made once and everyone sees the same numbers.',
  whatsappText: "Hi MetLink, I'd like to discuss ERP software.",
  featuresTitle: 'Modules you can start with',
  features: [
    { title: 'Inventory', desc: 'Item master, godown-wise stock, batches or serial numbers, reorder alerts and stock transfer.' },
    { title: 'Purchase', desc: 'Requirement, supplier quotes, purchase order, goods receipt and pending deliveries.' },
    { title: 'Sales and dispatch', desc: 'Orders, availability check, packing, challan, dispatch status and customer updates.' },
    { title: 'Production', desc: 'Bill of materials, job cards, material issue, work in progress and finished goods.' },
    { title: 'Billing and accounts link', desc: 'Invoices from dispatched orders, payment follow-up and posting to Tally.' },
    { title: 'Owner dashboard', desc: 'Orders pending, stock at risk, money due and production status on one screen.' },
  ],
  situationsTitle: 'When ERP starts to pay off',
  situations: [
    { title: 'Stock does not match', desc: 'The sheet says material is there, the store says it is not. Recording each receipt and issue once reduces the guesswork.' },
    { title: 'Order status needs five calls', desc: 'Sales has to ask the store, production and accounts. A shared order screen answers the customer in one look.' },
    { title: 'The same data is typed again', desc: 'Orders are re-entered for production, challan and invoice. One record moving through stages avoids this.' },
  ],
  sections: [
    {
      title: 'Custom ERP software development in India, one module at a time',
      paragraphs: [
        'You do not need every module on day one. Large ERP projects often stall because everything changes at once. We pick the module where the loss is biggest, make it work with real data, and then add the next.',
        'We also keep what already works. If your accountant is happy with Tally, accounting can stay in Tally and the ERP can send entries to it.',
      ],
    },
    {
      title: 'ERP by type of organisation',
      paragraphs: ['The base is the same, but the daily screens differ. Some examples:'],
      bullets: [
        'ERP for manufacturing: bill of materials, job cards, raw material planning, quality checks and job work.',
        'ERP for a small business: orders, stock, billing and payment follow-up, without screens you will never use.',
        'ERP for a school: admissions, fee schedules, receipts, attendance and parent messages.',
        'ERP for construction: project-wise material indents, site stock, vendor bills, labour records and progress.',
        'ERP for trading and distribution: price lists, dealer orders, credit limits and dispatch.',
      ],
    },
    {
      title: 'GST, e-invoicing and your ERP',
      paragraphs: [
        'Billing screens must capture GSTIN, HSN codes and tax correctly. If your turnover makes e-invoicing or e-way bills compulsory for you, the ERP or Tally needs to handle that step. Please confirm the current rules and limits for your business with your accountant, and we will build to them.',
      ],
    },
  ],
  stepsTitle: 'How an ERP project runs',
  steps: [
    { title: 'Walk the process', desc: 'We follow one order from enquiry to payment and note every sheet, register and message used on the way.' },
    { title: 'Plan the first module', desc: 'You get a written scope, price and timeline for the first module and an outline of later ones.' },
    { title: 'Run side by side', desc: 'Your team uses the new module with real entries alongside the old method until the numbers agree.' },
    { title: 'Switch and extend', desc: 'We load opening balances, train each department, stop the old sheet and begin the next module.' },
  ],
  toolsTitle: 'Tools your ERP can connect to',
  tools: ['TallyPrime', 'WhatsApp Business Platform', 'Barcode and QR scanners', 'Weighing and billing systems that export data', 'Website and dealer portals', 'CRM', 'Payment gateways', 'Excel import and export'],
  faqs: [
    { q: 'Do we have to stop using Tally?', a: 'No. Many businesses keep accounts in Tally and use the ERP for stock, production and orders. The two can exchange masters and vouchers. We confirm what is possible after seeing your Tally setup.' },
    { q: 'How much does custom ERP software cost?', a: 'It depends on the modules, number of users and locations, data to move and connections needed. We quote the first module in writing so you can judge value before committing to more.' },
    { q: 'How long before we can use it?', a: 'It depends on the module. We build in stages, so you use the first part while later parts are planned. The timeline is written in the quote.' },
    { q: 'Our staff are not comfortable with computers. Will they manage?', a: 'We design each screen around one job, with few fields and clear buttons. Screens can use the item names your team already uses. We train people on their own tasks, not the whole system.' },
    { q: 'Is it cloud or on our own computer?', a: 'Both are possible. Cloud is easier to reach from several locations. A local server can suit a site with poor internet. We explain the running cost and backup duty of each.' },
    { q: 'What happens to our old Excel data?', a: 'We import item, customer, supplier and opening stock data after cleaning it with you. Old transaction history can be kept for reference if moving it is not worth the effort.' },
  ],
  related: [links.tally, links.crm, links.automation, links.whatsapp, links.indore],
  articles: ['rpa-vs-ai-agents-automation-2026', 'ai-workflow-automation-guide-2026'],
  formTitle: 'Tell us what you want to control',
};

const tallyIntegration: LandingContent = {
  path: links.tally.href,
  crumbs: [home, services, automation, { name: 'Tally Integration', path: links.tally.href }],
  category: 'Business Automation',
  serviceName: 'Tally Integration',
  metaTitle: 'Tally Integration with WhatsApp, CRM & Web',
  metaDescription: 'Connect TallyPrime to WhatsApp, your website or CRM. Send invoices automatically and stop entering the same data twice.',
  h1: 'Tally integration with WhatsApp, CRM and your website',
  intro: 'For businesses that keep accounts in TallyPrime but take orders and follow up somewhere else. We connect Tally to your other tools, so invoices, stock and payments do not have to be typed twice.',
  whatsappText: "Hi MetLink, I need help with Tally integration.",
  featuresTitle: 'What we can connect',
  features: [
    { title: 'Invoices to customers', desc: 'Send the invoice on WhatsApp or email after it is made, using approved message templates.' },
    { title: 'Payment reminders', desc: 'Pick up outstanding bills from Tally and remind customers before and after the due date.' },
    { title: 'Orders into Tally', desc: 'Orders from your website, CRM or app can create sales orders or vouchers with the right ledger and items.' },
    { title: 'Stock out to sales', desc: 'Show current stock and rates to your sales team or online store without giving them access to the books.' },
    { title: 'Management reports', desc: 'Daily sales, collections and overdue amounts sent to the owner’s phone or a dashboard.' },
    { title: 'Error log', desc: 'Every transfer is recorded. If a voucher fails, you see why and can send it again.' },
  ],
  situationsTitle: 'Situations we plan for',
  situations: [
    { title: 'Online orders typed again', desc: 'Someone copies each website or marketplace order into Tally at night. Creating the voucher automatically removes that step.' },
    { title: 'Collections depend on memory', desc: 'Reminders go out only when someone checks the outstanding report. A scheduled reminder does not forget.' },
    { title: 'Sales cannot see dues', desc: 'A salesperson takes a new order from a customer who has not paid. The CRM can show the balance before they do.' },
  ],
  sections: [
    {
      title: 'Tally WhatsApp integration',
      paragraphs: [
        'TallyPrime already has an option to share invoices and reports on WhatsApp after you set up a WhatsApp Business account through Tally’s provider and get templates approved. If sharing one document at a time is enough for you, use that first. We can help you set it up.',
        'A custom integration is useful when you want messages sent without anyone clicking, reminders on a schedule, replies recorded in a CRM, or your own wording and rules.',
      ],
    },
    {
      title: 'Tally with Zoho CRM, Shopify and web apps',
      paragraphs: ['Each link has a clear direction. We agree which system is the master for each kind of data before building.'],
      bullets: [
        'Zoho CRM: customers and won deals go to Tally; outstanding balance and invoice status come back.',
        'Shopify: paid orders become sales vouchers; stock quantity can flow from Tally to the store.',
        'Custom web or mobile app: dealers or field staff place orders that reach Tally after approval.',
      ],
    },
    {
      title: 'Tally API: how the connection works',
      paragraphs: [
        'People often ask for the “Tally API”. TallyPrime can act as a server and accept XML requests over HTTP, by default on port 9000. Its customisation language, TDL, also supports JSON and XML data exchange.',
        'TallyPrime must be running with the company loaded for a live exchange. So we plan for the times it is closed: requests wait in a queue and are sent when Tally is available. If your Tally runs on an office computer, we also plan a secure way to reach it without opening it to the public internet.',
      ],
    },
  ],
  stepsTitle: 'How a Tally integration runs',
  steps: [
    { title: 'Check your Tally', desc: 'We note your TallyPrime release, how companies, ledgers and stock items are set up, and where Tally runs.' },
    { title: 'Agree the data rules', desc: 'We list which fields move, in which direction and how often, and give you a written quote.' },
    { title: 'Test on a copy', desc: 'We build and test on a copy of your company data, never first on live books. Your accountant checks the vouchers.' },
    { title: 'Go live and watch', desc: 'We start with a small set, compare totals for the first days and then open it fully.' },
  ],
  toolsTitle: 'Tools commonly connected with Tally',
  tools: ['TallyPrime', 'WhatsApp Business Platform', 'Zoho CRM', 'Shopify', 'Custom websites and apps', 'Your ERP', 'Excel and Power BI', 'Email', 'Payment gateways'],
  faqs: [
    { q: 'Will integration change or damage our Tally data?', a: 'We test on a copy first and agree exactly what may be created or changed. Take a backup before go-live. Read-only reports do not write anything to your books.' },
    { q: 'Which version of Tally do you need?', a: 'Please tell us your TallyPrime release. Newer releases support more options. If you use a very old version, we may suggest upgrading before integration, and we will say why.' },
    { q: 'Tally runs on one office PC. Is that enough?', a: 'Usually, for a small business. The computer must be on with TallyPrime and the company open when data moves. For round-the-clock exchange, a server or a hosted Tally setup is more reliable.' },
    { q: 'Who pays for WhatsApp messages?', a: 'Meta charges for WhatsApp Business messages by category, and a provider may add its own fee. These are running costs paid by your business, separate from our development charge.' },
    { q: 'Can you connect more than one Tally company?', a: 'Yes, if the rules are clear about which order or customer belongs to which company. We include that mapping in the scope.' },
    { q: 'What does Tally integration cost?', a: 'It depends on the number of data types, directions, the other system and your Tally customisations. We send a written quote after checking your setup.' },
  ],
  related: [links.whatsapp, links.crm, links.erp, links.website, links.automation],
  articles: ['ai-workflow-automation-guide-2026', 'rpa-vs-ai-agents-automation-2026'],
  formTitle: 'Tell us what you want Tally to talk to',
};

const whatsappAutomation: LandingContent = {
  path: links.whatsapp.href,
  crumbs: [home, services, automation, { name: 'WhatsApp Automation', path: links.whatsapp.href }],
  category: 'Business Automation',
  serviceName: 'WhatsApp Automation',
  metaTitle: 'WhatsApp Automation & Chatbots for Business',
  metaDescription: 'Reply to enquiries, send reminders, take orders and follow up on WhatsApp automatically. For clinics, real estate, restaurants and shops.',
  h1: 'WhatsApp automation for business enquiries, orders and follow-ups',
  intro: 'For businesses that get more WhatsApp messages than the team can answer on time. We set up automated replies, reminders and order flows on the WhatsApp Business Platform, with a person taking over when needed.',
  whatsappText: "Hi MetLink, I'd like to automate our WhatsApp.",
  featuresTitle: 'What you get',
  features: [
    { title: 'Instant first reply', desc: 'Greet the customer, ask what they need and collect details, even after working hours.' },
    { title: 'WhatsApp chatbot', desc: 'Menu buttons and answers from your own information for timings, prices you publish, location and common queries.' },
    { title: 'Hand-over to your team', desc: 'When the bot cannot help or the customer asks, the chat moves to a person with the history.' },
    { title: 'Reminders and updates', desc: 'Appointment, visit, payment, dispatch and renewal messages sent from your records.' },
    { title: 'Orders and bookings', desc: 'Let customers choose items or time slots in chat and confirm them.' },
    { title: 'Records in one place', desc: 'Enquiries and their status go to a CRM or sheet, so nothing depends on one phone.' },
  ],
  situationsTitle: 'Where businesses use it',
  situations: [
    { title: 'Real estate', desc: 'A buyer messages from an ad. The bot asks budget, location and size, shares project details and offers a site visit slot to your sales team.' },
    { title: 'Restaurants', desc: 'Customers see the menu, place an order or book a table in chat. Staff get a clear order instead of a missed call.' },
    { title: 'Hotels', desc: 'Guests ask about rooms, dates and directions. After booking they receive confirmation, check-in details and a feedback request.' },
  ],
  sections: [
    {
      title: 'What WhatsApp chatbot pricing includes',
      paragraphs: ['A chatbot has two kinds of cost. Ask any provider to show both.'],
      bullets: [
        'Setup: designing the conversation, building it, connecting your CRM or other tools and testing. This depends on the number of flows and connections.',
        'Running: Meta’s per-message charges, which differ for marketing, utility, authentication and service messages; any provider platform fee; and hosting.',
        'Meta includes a monthly free allowance of service messages for each business number. Rates and rules change, so check Meta’s current pricing page before you budget.',
      ],
    },
    {
      title: 'WhatsApp for clinics and shops',
      paragraphs: [
        'A clinic can let patients ask for a slot, get a reminder before the visit and receive follow-up dates. Medical advice stays with the doctor, and only the details needed for the booking are collected.',
        'A shop can share its catalogue, take an order with the delivery address, send the payment link and tell the customer when the parcel leaves.',
      ],
    },
    {
      title: 'Rules to follow on WhatsApp',
      paragraphs: [
        'Customers should agree to receive your messages, and it should be easy to stop them. Messages that start a conversation use templates approved by Meta. Sending bulk messages from a personal number through unofficial tools can get the number blocked, so we use the official platform.',
        'Meta does not allow general-purpose AI assistants on the platform. A business bot that helps your own customers with your own services is a different thing, and that is what we build.',
      ],
    },
  ],
  stepsTitle: 'How a WhatsApp project runs',
  steps: [
    { title: 'List the messages', desc: 'We collect the questions you get most and the reminders you send, and decide what to automate first.' },
    { title: 'Set up the account', desc: 'We help verify your business with Meta, set up the number and submit templates for approval.' },
    { title: 'Build and try', desc: 'We build the flows and connections. Your team tests them as customers would.' },
    { title: 'Launch and improve', desc: 'We go live, read where people drop off or ask for a person, and adjust the answers.' },
  ],
  toolsTitle: 'Tools it connects to',
  tools: ['WhatsApp Business Platform', 'CRM', 'Tally', 'Website forms', 'Click-to-WhatsApp ads', 'Google Calendar', 'Google Sheets', 'Payment gateways', 'Order and booking systems'],
  faqs: [
    { q: 'Can we keep our existing WhatsApp number?', a: 'Often, yes, but moving a number to the Business Platform changes how you use it. We check your case and explain what changes before you decide. A separate business number is sometimes simpler.' },
    { q: 'Do you use AI in the chatbot?', a: 'Only where it helps. Menus and buttons are best for bookings and orders. AI can help answer free-text questions from your own documents, with a clear hand-over to a person when it is unsure.' },
    { q: 'Can we send offers to all our customers?', a: 'You can send marketing templates to people who agreed to receive them. Meta charges for each delivered message and limits can apply, so it is better to send fewer, relevant messages.' },
    { q: 'What happens if the bot cannot answer?', a: 'It says so and passes the chat to your team with the conversation so far. You choose who is alerted and what the customer is told outside working hours.' },
    { q: 'What languages can it use?', a: 'Flows can be written in English, Hindi or other languages your customers use. You review the wording before launch.' },
    { q: 'How long does setup take?', a: 'It depends on the flows, connections and how quickly Meta verification and template approval complete. We give a written timeline and name the steps that are outside our control.' },
  ],
  related: [links.crm, links.tally, links.automation, links.website, links.marketing],
  articles: ['whatsapp-ai-chatbot-customer-support', 'ai-lead-qualification-follow-up-automation'],
  formTitle: 'Tell us which messages take your time',
};

const automationServices: LandingContent = {
  path: links.automation.href,
  crumbs: [home, services, { name: 'Business Automation', path: links.automation.href }],
  category: 'Business Automation',
  serviceName: 'Business Automation',
  metaTitle: 'Business Automation Services in Indore',
  metaDescription: 'We connect the tools you already use and automate follow-ups, reports, invoices and data entry. Tell us one manual task and we will map it.',
  h1: 'Business automation services in Indore',
  intro: 'For teams that spend hours copying data, chasing replies and preparing the same reports. We connect the tools you already use and automate those steps, so people handle the exceptions instead of the routine.',
  whatsappText: "Hi MetLink, I have a manual task I'd like to automate.",
  featuresTitle: 'What we automate',
  features: [
    { title: 'Workflow automation', desc: 'When something happens in one tool, the next step happens in another, with alerts if it fails.' },
    { title: 'Follow-ups and reminders', desc: 'Leads, payments, renewals and appointments are chased on time on WhatsApp or email.' },
    { title: 'Documents', desc: 'Quotations, invoices and letters made from your data, and details read from incoming bills.' },
    { title: 'Reports', desc: 'Daily or weekly numbers collected from several sources and sent without manual work.' },
    { title: 'Approvals', desc: 'Purchase, discount, leave and expense requests go to the right person, with a record of who decided.' },
    { title: 'AI assistants', desc: 'Helpers that sort messages, draft replies or answer from your documents, with a person checking where it matters.' },
  ],
  situationsTitle: 'Good first automations',
  situations: [
    { title: 'Lead to salesperson', desc: 'An enquiry from your website or ad is saved, assigned and acknowledged without anyone copying it.' },
    { title: 'Invoice to reminder', desc: 'A new invoice is shared with the customer and followed up until it is marked paid.' },
    { title: 'Morning report', desc: 'The owner gets yesterday’s orders, collections and pending items before the day starts.' },
  ],
  sections: [
    {
      title: 'AI automation agency in India for practical work',
      paragraphs: [
        'Not every task needs AI. A fixed rule is cheaper and easier to check when the steps never change. AI helps when the input varies, such as reading messages, bills or documents. We use the simplest method that does the job and tell you where a person must still check.',
        'We work with businesses across India online, and meet teams in Indore when that helps.',
      ],
    },
    {
      title: 'How to choose what to automate first',
      paragraphs: ['Write down one task and answer these. It is enough to start a useful discussion:'],
      bullets: [
        'How often does it happen in a week?',
        'How many minutes does it take each time?',
        'What goes wrong when it is late or missed?',
        'Which tools hold the information now?',
        'Who decides when something unusual comes up?',
      ],
    },
  ],
  stepsTitle: 'How an automation project runs',
  steps: [
    { title: 'Map one task', desc: 'You show us how it is done today. We write the steps, exceptions and tools involved.' },
    { title: 'Quote and agree', desc: 'You get the scope, price, running costs and what the automation will not do.' },
    { title: 'Build and test', desc: 'We run it on sample cases, including wrong and missing data.' },
    { title: 'Run and hand over', desc: 'It goes live with logs and alerts. Your team learns how to pause it and handle failures.' },
  ],
  toolsTitle: 'Tools we connect',
  tools: ['n8n', 'Make', 'Zapier', 'WhatsApp Business Platform', 'Tally', 'Google Workspace', 'Zoho', 'HubSpot', 'Shopify', 'Slack', 'Your own software'],
  faqs: [
    { q: 'Do we need to replace our software?', a: 'Usually not. Automation connects what you have. If a tool gives no safe way to exchange data, we tell you and suggest an alternative.' },
    { q: 'What does automation cost?', a: 'It depends on the number of steps, tools and exceptions. Some platforms also charge by usage. We list our charge and the running costs separately in the quote.' },
    { q: 'What if an automation fails at night?', a: 'Each run is logged. Failed steps raise an alert and can be retried. Important actions, such as payments, are not repeated without a check.' },
    { q: 'Is our data safe?', a: 'We use only the access each step needs, under your accounts where possible, and agree where data is stored. Please tell us about any client or legal limits on data before we design.' },
    { q: 'Will this remove jobs?', a: 'Most first projects remove copying and chasing, not judgement. Your team decides how to use the time that is freed.' },
    { q: 'How do we start?', a: 'Send one manual task through the form or WhatsApp. We will map it and tell you whether automating it is worth doing.' },
  ],
  related: [links.whatsapp, links.tally, links.crm, links.erp, links.indore],
  articles: ['ai-workflow-automation-guide-2026', 'rpa-vs-ai-agents-automation-2026', 'roi-of-ai-automation-case-studies-2026'],
  formTitle: 'Tell us one manual task',
};

const digitalMarketing: LandingContent = {
  path: links.marketing.href,
  crumbs: [home, services, { name: 'Digital Marketing', path: links.marketing.href }],
  category: 'Digital Marketing',
  serviceName: 'Digital Marketing',
  metaTitle: 'Digital Marketing Company in Indore',
  metaDescription: 'SEO, Google and Meta ads, and social media for businesses in Indore and across India, with clear reports on leads and spend.',
  h1: 'Digital marketing company in Indore',
  intro: 'For businesses that want more enquiries but cannot tell which marketing is working. We run search, ads and social media, track calls, forms and WhatsApp clicks, and report which channels bring enquiries and what they cost.',
  whatsappText: "Hi MetLink, I'd like help with digital marketing.",
  featuresTitle: 'What we do',
  features: [
    { title: 'SEO', desc: 'Fix technical problems, improve pages for the searches your buyers make, and build useful content over time.' },
    { title: 'Google Ads', desc: 'Search and video campaigns with chosen keywords, areas and timings, and unwanted searches removed.' },
    { title: 'Meta ads', desc: 'Facebook and Instagram campaigns with lead forms or click-to-WhatsApp, tested with different creatives.' },
    { title: 'Social media', desc: 'A content calendar, posts and short videos, and replies to comments and messages.' },
    { title: 'Google Business Profile', desc: 'Correct details, photos, services and a simple way to ask genuine customers for reviews.' },
    { title: 'Tracking and reports', desc: 'Leads by source, cost per lead and what we will change next, in plain language.' },
  ],
  situationsTitle: 'When this helps',
  situations: [
    { title: 'You are new to the area', desc: 'Local ads and a complete Google Business Profile help people nearby find you while SEO builds.' },
    { title: 'Ad spend feels wasted', desc: 'Clicks are high but enquiries are few. We check targeting, search terms and the landing page before adding budget.' },
    { title: 'Social pages are quiet', desc: 'Posting happens only when someone is free. A planned calendar keeps your pages current.' },
  ],
  sections: [
    {
      title: 'Social media marketing agency in Indore',
      paragraphs: [
        'As a social media marketing agency in Indore, we plan content around your buyers, not only festivals and greetings. That means product use, answers to common questions, behind-the-scenes work and offers. We agree the number of posts and videos in advance, and you approve them before they go out.',
      ],
    },
    {
      title: 'SEO, Google ads and Meta ads: which first?',
      paragraphs: [
        'Ads bring traffic while you pay and help you learn quickly which message works. SEO takes longer and keeps working after the effort is made. People searching on Google already want something; people on Instagram may need to be shown why they should care.',
        'We suggest a mix based on your product, area and budget. Your ad budget is paid to Google or Meta from your own account, so you can always see the spend.',
      ],
    },
    {
      title: 'What we will not promise',
      paragraphs: [
        'No agency controls Google rankings or ad auctions. We do not promise a first position, a fixed number of leads or instant results. We do agree what we will deliver each month and how we will measure it.',
      ],
    },
  ],
  stepsTitle: 'How a marketing engagement runs',
  steps: [
    { title: 'Audit', desc: 'We look at your website, profiles, past ads and tracking, and ask which enquiries are worth the most.' },
    { title: 'Plan and quote', desc: 'You get channels, monthly deliverables, suggested ad budget and our fee in writing.' },
    { title: 'Set up tracking', desc: 'Forms, calls and WhatsApp clicks are tracked before money is spent on ads.' },
    { title: 'Run and review', desc: 'We publish, test and adjust, and review the numbers with you every month.' },
  ],
  toolsTitle: 'Tools we work with',
  tools: ['Google Ads', 'Google Analytics 4', 'Google Search Console', 'Google Business Profile', 'Meta Ads Manager', 'SEMrush', 'HubSpot', 'WhatsApp Business'],
  faqs: [
    { q: 'What does digital marketing cost?', a: 'There are two parts: our fee for the work and the ad budget paid to Google or Meta. Both depend on channels, areas and content volume. We put them separately in a written quote.' },
    { q: 'How soon will we see enquiries?', a: 'Ads can bring enquiries soon after they start, though the first weeks are for testing. SEO usually takes months. We cannot promise a date or a number.' },
    { q: 'Do you make the videos and graphics?', a: 'Yes, video editing and graphic design are part of our services. If filming is needed, we agree who shoots what.' },
    { q: 'Who owns the ad accounts?', a: 'Please keep ad accounts, Google Business Profile and analytics in your business name and give us access. Your history stays with you.' },
    { q: 'Do you work only with Indore businesses?', a: 'No. We are based in Indore and work with businesses across India online. Local meetings are possible in Indore.' },
    { q: 'Can leads go straight to our CRM or WhatsApp?', a: 'Yes. Lead forms and website enquiries can be sent to your CRM, with an instant acknowledgement to the customer.' },
  ],
  related: [links.seo, links.website, links.whatsapp, links.crm, links.indore],
  articles: ['performance-marketing-roas-guide', 'ai-lead-qualification-follow-up-automation'],
  formTitle: 'Ask for a marketing plan',
};

const softwareIndore: LandingContent = {
  path: links.indore.href,
  crumbs: [home, { name: 'Software Company in Indore', path: links.indore.href }],
  category: 'Software Development',
  serviceName: 'Software Development in Indore',
  metaTitle: 'Software Company in Indore: Web, CRM & ERP',
  metaDescription: 'MetLink is a software company in Indore building websites, CRM, ERP and automation for local and national businesses. Call or WhatsApp us.',
  h1: 'Software company in Indore for websites, CRM, ERP and automation',
  intro: 'MetLink is based in Indore, Madhya Pradesh. We build software for owners who have outgrown registers, spreadsheets and scattered chats, and we support it after launch.',
  whatsappText: "Hi MetLink, I'm looking for a software company in Indore.",
  featuresTitle: 'What we build',
  features: [
    { title: 'Websites and online stores', desc: 'Business websites and ecommerce stores that are fast on phones and ready for Google.' },
    { title: 'Custom CRM', desc: 'Leads, follow-ups, quotations and sales reports built around your process.' },
    { title: 'Custom ERP', desc: 'Stock, purchase, production, dispatch and billing in one system that works with Tally.' },
    { title: 'Business automation', desc: 'WhatsApp, Tally and AI automation that removes repeat work.' },
    { title: 'Web and mobile applications', desc: 'Customer portals, dealer ordering, booking and internal tools.' },
    { title: 'Digital marketing', desc: 'SEO, Google and Meta ads and social media to bring the enquiries in.' },
  ],
  situationsTitle: 'Why work with an IT company in Indore',
  situations: [
    { title: 'Meet face to face', desc: 'We can visit or meet to see how your shop floor, office or counter actually works, which a video call often misses.' },
    { title: 'Same working day', desc: 'Calls and reviews happen in your time zone, in Hindi or English.' },
    { title: 'Easy to reach', desc: 'You can call or WhatsApp us about your project, before and after launch.' },
  ],
  sections: [
    {
      title: 'Choosing a software development company in Indore',
      paragraphs: ['Ask any software company, including us, these questions before you pay:'],
      bullets: [
        'Is the scope written down, with what is not included?',
        'Who owns the code, the data and the accounts after payment?',
        'Can we see working screens before the final payment?',
        'What does support cost after launch, and what does it cover?',
        'What are the yearly running costs, such as hosting and message charges?',
        'How do we get our data out if we change vendors?',
      ],
    },
    {
      title: 'Local and national work',
      paragraphs: [
        'Our office location is Indore. Businesses elsewhere in India work with us online, with the same written scope and staged reviews.',
      ],
    },
  ],
  stepsTitle: 'How we work with you',
  steps: [
    { title: 'First conversation', desc: 'Call, WhatsApp or send the form and tell us the problem.' },
    { title: 'Written quote', desc: 'We note requirements and send scope, price and timeline.' },
    { title: 'Build in stages', desc: 'You review working parts and correct them early.' },
    { title: 'Launch and support', desc: 'We move data, train your team and agree support terms.' },
  ],
  toolsTitle: 'Technology and tools we use',
  tools: ['Next.js and React', 'Node.js', 'Python', 'PostgreSQL, MySQL and MongoDB', 'AWS and Google Cloud', 'WhatsApp Business Platform', 'TallyPrime', 'n8n and Make'],
  faqs: [
    { q: 'Where is MetLink located?', a: 'In Indore, Madhya Pradesh, India. Please call or WhatsApp us to arrange a meeting before visiting.' },
    { q: 'Do you take small projects?', a: 'Tell us what you need. A small, clear first step such as one workflow or a landing page is often a sensible way to start.' },
    { q: 'What will my project cost?', a: 'It depends on the scope. We send a written quote after understanding it, including running costs that you pay to other providers.' },
    { q: 'Who owns the software you build?', a: 'Once all fees are paid, the rights in work made specifically for you under a signed statement of work pass to you, unless we agree otherwise in writing. Our earlier tools, templates and reusable code stay ours. Your data remains yours. See section 6 of our Terms of Service.' },
    { q: 'Can you take over software built by someone else?', a: 'We can review it first. You need to give us the source code and access. We then tell you whether to fix, extend or rebuild it.' },
    { q: 'Do you provide support after launch?', a: 'Yes, under terms agreed with you: what is covered, how to report a problem and what is billed separately.' },
  ],
  related: [links.website, links.crm, links.erp, links.automation, links.marketing],
  articles: ['ai-workflow-automation-guide-2026', 'ai-automation-business-2025'],
  formTitle: 'Talk to us in Indore',
};

export const landingPages: Record<string, LandingContent> = {
  [websiteDevelopment.path]: websiteDevelopment,
  [crmDevelopment.path]: crmDevelopment,
  [erpDevelopment.path]: erpDevelopment,
  [tallyIntegration.path]: tallyIntegration,
  [whatsappAutomation.path]: whatsappAutomation,
  [automationServices.path]: automationServices,
  [digitalMarketing.path]: digitalMarketing,
  [softwareIndore.path]: softwareIndore,
};
