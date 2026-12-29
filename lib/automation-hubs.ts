// Written content for the seven automation industry hubs. Each hub has its own
// text. Ideas only: nothing here claims work already done for a client.

export interface AutomationHub {
  h1: string;
  intro: string;
  problems: string[];
  /** Topic slugs from lib/automation-data.ts, with the reason to start there. */
  startWith: { slug: string; why: string }[];
  needs: string;
  care: string;
  faqs: { q: string; a: string }[];
  services: { label: string; href: string }[];
}

const whatsapp = { label: 'WhatsApp automation', href: '/services/automation-first/whatsapp-automation' };
const tally = { label: 'Tally integration', href: '/services/automation-first/tally-integration' };
const crm = { label: 'Custom CRM development', href: '/services/software-development/crm-development' };
const erp = { label: 'Custom ERP software', href: '/services/software-development/erp-development' };
const website = { label: 'Website development', href: '/services/software-development/website-development' };
const marketing = { label: 'Digital marketing', href: '/services/digital-marketing' };

export const automationHubs: Record<string, AutomationHub> = {
  'restaurant-cafe': {
    h1: 'Automation for restaurants and cafes',
    intro: 'For owners whose staff juggle calls, chats, tables and stock at the same time. Automate the routine messages and records so the team can look after guests.',
    problems: [
      'Calls go unanswered during rush hours and the order or booking is lost.',
      'Orders taken by phone or chat are written again for the kitchen, and mistakes creep in.',
      'Stock runs out without warning, or extra stock is wasted.',
      'Regular guests are not remembered or invited back.',
    ],
    startWith: [
      { slug: 'whatsapp-ordering-bot', why: 'Takes orders in chat with a clear item list, so fewer calls are missed.' },
      { slug: 'table-reservation-automation', why: 'Confirms bookings and sends a reminder, so you can plan seating.' },
      { slug: 'inventory-alert-automation', why: 'Warns the manager before a key item runs low.' },
    ],
    needs: 'Your menu with prices, table and timing details, the billing or POS system you use and whether it can share data, and a WhatsApp Business number.',
    care: 'Keep the menu, prices and availability current in one place. Allergen information shown to guests must be checked by your kitchen, not guessed by an assistant.',
    faqs: [
      { q: 'Will it work with our billing software?', a: 'It depends on whether the software allows data to be exported or connected. Tell us its name and version and we will check before quoting.' },
      { q: 'Can guests still call us?', a: 'Yes. Automation is an extra way to order or book. Calls and walk-ins continue as before.' },
      { q: 'Do we need our own app?', a: 'Usually not. WhatsApp and a simple web menu are enough to start.' },
      { q: 'Can it send offers to past guests?', a: 'Yes, to guests who agreed to receive them, using templates approved by Meta. Meta charges for these messages.' },
    ],
    services: [whatsapp, website, tally, marketing],
  },
  'real-estate': {
    h1: 'Automation for real estate developers and brokers',
    intro: 'For sales teams that get enquiries from portals, ads and WhatsApp and cannot call each one in time. Capture every lead, ask the basic questions and remind the team to follow up.',
    problems: [
      'Leads from different portals sit in different inboxes.',
      'Sales executives repeat the same questions about budget, location and size.',
      'Site visits are fixed on the phone and then forgotten.',
      'Owners cannot see which source brings serious buyers.',
    ],
    startWith: [
      { slug: 'ai-lead-qualification-system', why: 'Collects budget, location and timing before a person calls.' },
      { slug: 'site-visit-booking-automation', why: 'Offers slots, confirms the visit and sends a reminder with the location.' },
      { slug: 'automated-follow-up-workflows', why: 'Keeps a next step on every open lead.' },
    ],
    needs: 'The list of lead sources, your project details and price sheet, sales stages, and who should get which lead.',
    care: 'Project details in automated messages should match your RERA registration and current availability. Give buyers an easy way to stop messages.',
    faqs: [
      { q: 'Can leads from property portals come in automatically?', a: 'Often, yes, through the portal’s own integration or lead emails. We check each portal you use.' },
      { q: 'Will a bot put off serious buyers?', a: 'Keep it short: a few questions, then a person. A buyer can ask for a call at any step.' },
      { q: 'We already use a CRM. Do we have to change?', a: 'No. If it can receive data, we connect to it. If it cannot, we will say so.' },
      { q: 'Can brokers and channel partners use it?', a: 'Yes, with their own access so they see only their leads.' },
    ],
    services: [crm, whatsapp, website, marketing],
  },
  'healthcare-clinics': {
    h1: 'Automation for clinics and healthcare practices',
    intro: 'For clinics where the front desk spends the day on calls about timings, slots and reports. Automate bookings and reminders so patients get answers and staff can focus on the people in front of them.',
    problems: [
      'The phone is busy and patients cannot get a slot.',
      'Patients forget visits or follow-up dates.',
      'Reports are collected by hand and asked for again and again.',
      'Patient details are spread over registers, files and chats.',
    ],
    startWith: [
      { slug: 'appointment-booking-automation', why: 'Lets patients pick a slot and get a confirmation.' },
      { slug: 'patient-reminder-system', why: 'Sends visit and follow-up reminders on the date you set.' },
      { slug: 'lab-report-delivery-automation', why: 'Tells the patient when a report is ready and shares it safely.' },
    ],
    needs: 'Doctor timings, appointment rules, the clinic or lab software you use, and a WhatsApp Business number.',
    care: 'Health details are sensitive. Collect only what is needed, take consent, limit who can see records and follow India’s data protection law. An assistant must not diagnose or advise on treatment, and emergencies should go straight to a person.',
    faqs: [
      { q: 'Can patients who do not use WhatsApp still book?', a: 'Yes. The desk can add their booking to the same calendar, and reminders can go by SMS.' },
      { q: 'Will it replace our receptionist?', a: 'No. It takes routine bookings and questions. Your receptionist handles changes, urgent cases and patients at the desk.' },
      { q: 'Where is patient data stored?', a: 'We agree the storage location, access and backups with you in writing before building.' },
      { q: 'Can it work with several doctors?', a: 'Yes, each with their own timings and slot length.' },
    ],
    services: [whatsapp, crm, website, tally],
  },
  education: {
    h1: 'Automation for schools, colleges and coaching institutes',
    intro: 'For institutes where staff answer the same admission questions, chase fees and send notices by hand. Automate the routine so parents and students hear from you on time.',
    problems: [
      'Admission enquiries are noted on paper and not followed up.',
      'Fee reminders depend on someone checking a register.',
      'Notices reach some parents and miss others.',
      'Attendance and marks are typed into more than one place.',
    ],
    startWith: [
      { slug: 'student-inquiry-chatbot', why: 'Answers course, fee and timing questions and records the enquiry.' },
      { slug: 'fee-reminder-system', why: 'Reminds parents before the due date and shows what is pending.' },
      { slug: 'parent-notification-system', why: 'Sends notices and absence alerts to the right class.' },
    ],
    needs: 'Course and fee structure, class lists, the school or LMS software you use, and approved message templates.',
    care: 'Much of this data is about minors. Take parental consent, collect only what is needed and restrict access by role. Marks and admission decisions should be checked by a person.',
    faqs: [
      { q: 'Can it work with our school software?', a: 'If it can export or connect data, yes. Otherwise we can start from a controlled spreadsheet.' },
      { q: 'Can parents reply in Hindi?', a: 'Flows can be written in English, Hindi or both. You approve the wording.' },
      { q: 'Is this suitable for a small coaching centre?', a: 'Yes. Start with enquiries or fee reminders and add more only if it saves time.' },
      { q: 'Can parents pay from the reminder?', a: 'Yes, a payment link can be added using your payment gateway, which charges its own fee.' },
    ],
    services: [erp, whatsapp, website, marketing],
  },
  'ecommerce-d2c': {
    h1: 'Automation for ecommerce and D2C brands',
    intro: 'For online sellers whose team spends the day on “where is my order”, returns and stock updates. Automate order messages and data flow so the team can work on products and customers.',
    problems: [
      'Customers ask for order status again and again.',
      'Carts are left and nobody follows up.',
      'Stock differs between the website, marketplaces and the godown.',
      'Orders are typed into accounts by hand.',
    ],
    startWith: [
      { slug: 'order-tracking-automation', why: 'Sends status updates before the customer has to ask.' },
      { slug: 'abandoned-cart-recovery-automation', why: 'Reminds buyers who agreed to hear from you, with a link back to the cart.' },
      { slug: 'marketplace-integration-workflow', why: 'Keeps orders and stock in step across sales channels.' },
    ],
    needs: 'Your store platform, marketplaces, courier partners, accounting software and how returns are approved today.',
    care: 'Send marketing messages only with consent and keep opting out easy. Refunds and price changes should have limits and a person’s approval.',
    faqs: [
      { q: 'We use Shopify. Can you connect it to Tally?', a: 'Yes, paid orders can create sales vouchers and stock can be updated, after we agree the item and ledger mapping.' },
      { q: 'Can it handle returns?', a: 'It can collect the reason and photos, check your policy and send it for approval.' },
      { q: 'Will this work with marketplaces?', a: 'It depends on what each marketplace allows a seller to access. We check before quoting.' },
      { q: 'What running costs are there?', a: 'WhatsApp message charges, any automation platform fee and hosting. We list them in the quote.' },
    ],
    services: [website, tally, whatsapp, marketing],
  },
  'hr-recruitment': {
    h1: 'Automation for HR and recruitment teams',
    intro: 'For HR teams and recruiters buried in resumes, interview calls, leave requests and repeat questions. Automate the admin and keep decisions with people.',
    problems: [
      'Resumes arrive by email, portals and WhatsApp and are hard to compare.',
      'Fixing one interview takes many calls.',
      'Leave and attendance are corrected by hand at month end.',
      'New joiners wait for documents, accounts and information.',
    ],
    startWith: [
      { slug: 'interview-scheduling-automation', why: 'Shares free slots and sends reminders to candidate and panel.' },
      { slug: 'employee-onboarding-workflow', why: 'Collects documents and creates a checklist for each new joiner.' },
      { slug: 'leave-management-automation', why: 'Routes requests for approval and keeps balances in one place.' },
    ],
    needs: 'Your hiring stages, job sources, leave policy, attendance and payroll tools, and who approves what.',
    care: 'Screening tools can carry bias. Use them to organise applications, and let a person decide who is shortlisted or rejected. Limit access to salary and identity documents.',
    faqs: [
      { q: 'Will AI reject candidates?', a: 'We do not recommend it. It can sort and summarise applications so a recruiter can review them faster.' },
      { q: 'Can it connect to our payroll software?', a: 'If the software allows import or a connection, yes. Tell us which one you use.' },
      { q: 'Is it useful for a small company?', a: 'Often for onboarding and leave. If you hire rarely, hiring automation may not be worth it, and we will say so.' },
      { q: 'Can employees ask policy questions?', a: 'Yes, an assistant can answer from your policy documents and pass unclear cases to HR.' },
    ],
    services: [erp, whatsapp, crm],
  },
  'finance-accounting': {
    h1: 'Automation for finance and accounting teams',
    intro: 'For accounts teams that type bills, chase payments and build the same reports each month. Automate entry and reminders, and keep checking and approval with your accountant.',
    problems: [
      'Purchase bills are typed into accounts one by one.',
      'Customers are reminded late about dues.',
      'Bank and ledger matching takes days.',
      'The owner waits for month end to know the position.',
    ],
    startWith: [
      { slug: 'payment-reminder-automation', why: 'Reminds customers from your outstanding list on a fixed schedule.' },
      { slug: 'invoice-ocr-automation', why: 'Reads supplier bills into a draft entry that a person checks.' },
      { slug: 'financial-reporting-dashboard', why: 'Shows collections, dues and spending without manual compiling.' },
    ],
    needs: 'Your accounting software, sample bills with sensitive details removed, the approval steps and the reports you need.',
    care: 'Read values from documents can be wrong, so post them as drafts until checked. GST returns, payments and write-offs should always be approved by a responsible person.',
    faqs: [
      { q: 'Does it work with TallyPrime?', a: 'Yes, data can be exchanged with TallyPrime after we check your release and company setup.' },
      { q: 'How accurate is bill reading?', a: 'It varies with scan quality and layout. We test on your own samples first and keep a review step.' },
      { q: 'Can it file our GST returns?', a: 'It can prepare data and reminders. Filing should be reviewed and done by your accountant.' },
      { q: 'Who can see the figures?', a: 'Only the roles you allow. Reports can be limited to the owner and finance head.' },
    ],
    services: [tally, erp, whatsapp],
  },
};
