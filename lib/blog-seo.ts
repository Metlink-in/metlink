const link = {
  website: { label: 'Website development', href: '/services/software-development/website-development' },
  crm: { label: 'Custom CRM development', href: '/services/software-development/crm-development' },
  erp: { label: 'Custom ERP software', href: '/services/software-development/erp-development' },
  whatsapp: { label: 'WhatsApp automation', href: '/services/automation-first/whatsapp-automation' },
  tally: { label: 'Tally integration', href: '/services/automation-first/tally-integration' },
  automation: { label: 'Business automation services', href: '/services/automation-first' },
  marketing: { label: 'Digital marketing', href: '/services/digital-marketing' },
  ai: { label: 'AI development', href: '/services/ai-ml' },
};

/** Services that match an article, chosen by words in its slug. */
export function relatedServices(slug: string) {
  if (slug.includes('whatsapp')) return [link.whatsapp, link.crm, link.automation];
  if (slug.includes('tally')) return [link.tally, link.whatsapp, link.erp];
  if (slug.includes('erp')) return [link.erp, link.tally, link.automation];
  if (slug.includes('crm') || slug.includes('zoho') || slug.includes('lead')) return [link.crm, link.whatsapp, link.automation];
  if (slug.includes('website')) return [link.website, link.marketing, link.crm];
  if (slug.includes('marketing')) return [link.marketing, link.website, link.whatsapp];
  if (slug.includes('rag') || slug.includes('llm')) return [link.ai, link.automation];
  return [link.automation, link.tally, link.whatsapp];
}

/** Shorter search titles for articles whose headline does not fit in 60 characters. */
export const blogSeo: Record<string, { title: string; description?: string }> = {
  'roi-of-ai-automation-case-studies-2026': { title: 'AI Automation ROI: What to Measure' },
  'ai-lead-qualification-follow-up-automation': { title: 'AI Agents for Lead Qualification and Follow-Up' },
  'rpa-vs-ai-agents-automation-2026': { title: 'RPA vs AI Agents: Which to Choose' },
  'whatsapp-ai-chatbot-customer-support': { title: 'WhatsApp AI Chatbots for Customer Support' },
  'ai-workflow-automation-guide-2026': { title: 'AI Workflow Automation: A Guide' },
  'ai-automation-business-2025': { title: 'How AI Automation Changes Business Operations' },
  'performance-marketing-roas-guide': { title: 'Performance Marketing: A Guide to ROAS' },
  'llm-rag-enterprise-guide': { title: 'Building Production-Ready RAG Systems' },
};
