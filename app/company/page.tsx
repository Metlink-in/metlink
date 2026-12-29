import type { Metadata } from 'next';
import { getSection } from '@/lib/get-section';
import CompanyClient from './company-client';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema } from '@/lib/schema';
import { JsonLd } from '@/components/json-ld';

// See app/page.tsx for why this is ISR instead of force-dynamic.
export const revalidate = 86400;

export function generateMetadata(): Metadata {
  return buildMetadata({
    path: '/company',
    title: 'About Us',
    description:
      'MetLink is a software and marketing company in Indore building websites, CRM, ERP and automation for growing businesses. Meet the team.',
  });
}

// getSection() only substitutes lib/default-data.ts's defaults when the DB
// document is missing entirely (data is null/undefined) — an explicitly saved
// empty array (e.g. someone cleared a section from the admin panel) comes
// back as `[]` verbatim, not swapped for a default. So arrays that should
// never render as a blank section on the public page still need their own
// local fallback here, checked by length.

interface Value { title: string; desc: string }
interface TeamMember { name: string; role: string; specialty: string; initials: string; color: string; image?: string }
interface Milestone { year: string; event: string; desc: string }
interface Stat { value: string; label: string }

export default async function CompanyPage() {
  const [companyData, valuesData, teamData, timelineData, statsData] = await Promise.all([
    getSection<Record<string, string>>('company'),
    getSection<Value[]>('values'),
    getSection<TeamMember[]>('team'),
    getSection<Milestone[]>('timeline'),
    getSection<Stat[]>('stats'),
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Company', path: '/company' },
      ])} />
      <CompanyClient
        company={companyData ?? {}}
        valuesList={valuesData ?? []}
        teamList={teamData ?? []}
        milestonesList={timelineData ?? []}
        statsList={(statsData ?? []).map(s => [s.value, s.label])}
      />
    </>
  );
}
