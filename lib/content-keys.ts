// Sections whose copy was rewritten are stored under a new key in MongoDB.
// The old documents are left untouched, so a site still running the previous
// code is not affected. The admin panel reads and writes the new key.
const VERSIONED: Record<string, string> = {
  hero: 'hero_v2',
  clients: 'clients_v2',
  stats: 'stats_v2',
  whyus: 'whyus_v2',
  process: 'process_v2',
  company: 'company_v2',
  timeline: 'timeline_v2',
  contact: 'contact_v2',
  footer: 'footer_v2',
};

export function contentKey(section: string): string {
  return VERSIONED[section] ?? section;
}
