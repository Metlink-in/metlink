'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FadeIn } from '@/components/fade-in';
import { RevealHeading } from '@/components/reveal-heading';
import { SectionBackdrop } from '@/components/section-backdrop';

const techStack = [
  {
    category: 'Programming Languages',
    tools: [
      { name: 'JavaScript', logo: '/tools/javascript.svg' },
      { name: 'TypeScript', logo: '/tools/typescript.svg' },
      { name: 'Python',     logo: '/tools/python.svg' },
      { name: 'Go',         logo: '/tools/go.svg' },
      { name: 'Rust',       logo: '/tools/rust.svg' },
      { name: 'Java',       logo: '/tools/java.svg' },
      { name: 'C++',        logo: '/tools/cplusplus.svg' },
      { name: 'Scala',      logo: '/tools/scala.svg' },
    ],
  },
  {
    category: 'Frontend',
    tools: [
      { name: 'React',        logo: '/tools/react.svg' },
      { name: 'Next.js',      logo: '/tools/nextjs.svg', invert: true },
      { name: 'Vue.js',       logo: '/tools/vuejs.svg' },
      { name: 'Angular',      logo: '/tools/angular.svg' },
      { name: 'Tailwind CSS', logo: '/tools/tailwindcss.svg' },
      { name: 'Figma',        logo: '/tools/figma.svg' },
      { name: 'Framer',       logo: '/tools/framer.svg' },
      { name: 'GraphQL',      logo: '/tools/graphql.svg' },
    ],
  },
  {
    category: 'Backend & APIs',
    tools: [
      { name: 'Node.js',    logo: '/tools/nodejs.svg' },
      { name: 'FastAPI',    logo: '/tools/fastapi.svg' },
      { name: 'Django',     logo: '/tools/django.svg' },
      { name: 'Express',    logo: '/tools/express.svg', invert: true },
      { name: 'GraphQL',    logo: '/tools/graphql.svg' },
      { name: 'Supabase',   logo: '/tools/supabase.svg' },
      { name: 'Redis',      logo: '/tools/redis.svg' },
      { name: 'PostgreSQL', logo: '/tools/postgresql.svg' },
    ],
  },
  {
    category: 'Databases',
    tools: [
      { name: 'PostgreSQL', logo: '/tools/postgresql.svg' },
      { name: 'MySQL',      logo: '/tools/mysql.svg' },
      { name: 'MongoDB',    logo: '/tools/mongodb.svg' },
      { name: 'Redis',      logo: '/tools/redis.svg' },
      { name: 'Supabase',   logo: '/tools/supabase.svg' },
      { name: 'Snowflake',  logo: '/tools/snowflake.svg' },
    ],
  },
  {
    category: 'GenAI Models',
    tools: [
      { name: 'OpenAI',       logo: '/tools/openai.svg', invert: true },
      { name: 'Anthropic',    logo: '/tools/anthropic.svg', invert: true },
      { name: 'Gemini',       logo: '/tools/googlegemini.svg' },
      { name: 'Hugging Face', logo: '/tools/huggingface.svg' },
      { name: 'LangChain',    logo: '/tools/langchain.svg' },
    ],
  },
  {
    category: 'Cloud & DevOps',
    tools: [
      { name: 'AWS',            logo: '/tools/aws.svg' },
      { name: 'Google Cloud',   logo: '/tools/gcp.svg' },
      { name: 'Azure',          logo: '/tools/azure.svg' },
      { name: 'Docker',         logo: '/tools/docker.svg' },
      { name: 'Kubernetes',     logo: '/tools/kubernetes.svg' },
      { name: 'Terraform',      logo: '/tools/terraform.svg' },
      { name: 'GitHub Actions', logo: '/tools/github-actions.svg' },
      { name: 'Vercel',         logo: '/tools/vercel.svg' },
    ],
  },
  {
    category: 'Digital Marketing',
    tools: [
      { name: 'Google Ads', logo: '/tools/google-ads.svg' },
      { name: 'Meta Ads',   logo: '/tools/meta-ads.svg' },
      { name: 'GA4',        logo: '/tools/ga4.svg' },
      { name: 'HubSpot',    logo: '/tools/hubspot.svg' },
      { name: 'SEMrush',    logo: '/tools/semrush.svg' },
    ],
  },
  {
    category: 'Automation',
    tools: [
      { name: 'n8n',    logo: '/tools/n8n.svg' },
      { name: 'Make',   logo: '/tools/make.svg' },
      { name: 'Zapier', logo: '/tools/zapier.svg' },
      { name: 'Slack',  logo: '/tools/slack.svg' },
      { name: 'Notion', logo: '/tools/notion.svg' },
      { name: 'Stripe', logo: '/tools/stripe.svg' },
    ],
  },
];

const AC = '#2B80F0';

export function TechStack() {
  const [activeStack, setActiveStack] = useState(0);
  const [stackVisible, setStackVisible] = useState(true);
  const [stackPaused, setStackPaused] = useState(false);

  useEffect(() => {
    if (stackPaused) return;
    const t = setTimeout(() => {
      setStackVisible(false);
      setTimeout(() => {
        setActiveStack(p => (p + 1) % techStack.length);
        setStackVisible(true);
      }, 220);
    }, 3400);
    return () => clearTimeout(t);
  }, [activeStack, stackPaused]);

  const navigateStack = (dir: 1 | -1) => {
    setStackVisible(false);
    setTimeout(() => {
      setActiveStack(p => (p + dir + techStack.length) % techStack.length);
      setStackVisible(true);
    }, 200);
  };

  return (
    <section id="stack" className="relative overflow-hidden py-12 sm:py-20" style={{ background: '#07111F' }}>
      <SectionBackdrop tint="#06B6D4" tint2="#8B5CF6" />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-5">
            <span aria-hidden style={{ color: AC, fontSize: 14 }}>✦</span>
            <p className="label-overline" style={{ color: AC, letterSpacing: '0.28em' }}>Our Tech Stack</p>
          </div>
          <RevealHeading style={{ color: 'rgba(255,255,255,0.92)' }} segments={[{ text: 'Tech Capabilities Powering\nDigital Transformation' }]} />
        </FadeIn>

          {/* Card */}
          <FadeIn>
            <div className="relative">

            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 0 0 1px rgba(43,128,240,0.04), 0 24px 60px rgba(0,0,0,0.3)',
              }}
              onMouseEnter={() => setStackPaused(true)}
              onMouseLeave={() => setStackPaused(false)}
            >
              {/* Thin accent top line */}
              <div style={{ height: 1, background: 'linear-gradient(to right, transparent, rgba(43,128,240,0.5) 40%, rgba(95,168,255,0.7) 50%, rgba(43,128,240,0.5) 60%, transparent)' }} />

              {/* Fade wrapper, smooth category transitions */}
              <div style={{ opacity: stackVisible ? 1 : 0, transform: stackVisible ? 'translateY(0) scale(1)' : 'translateY(16px) scale(0.98)', transition: stackVisible ? 'opacity 0.35s cubic-bezier(0.16,1,0.3,1), transform 0.35s cubic-bezier(0.16,1,0.3,1)' : 'opacity 0.18s ease, transform 0.18s ease', willChange: 'opacity, transform' }}>

              {/* Category title with divider */}
              <div className="flex items-center gap-6 px-10 pt-9 pb-2">
                <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.07)' }} />
                <h3 className="font-semibold whitespace-nowrap"
                  style={{ color: 'rgba(255,255,255,0.88)', letterSpacing: '0.04em', fontSize: '0.95rem' }}>
                  {techStack[activeStack].category}
                </h3>
                <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.07)' }} />
              </div>

              {/* Tool logos grid */}
              <div className="grid grid-cols-3 sm:grid-cols-4 px-6 pb-5">
                {techStack[activeStack].tools.map((tool) => (
                  <div key={tool.name}
                    className="flex flex-col items-center justify-center gap-3 py-8 px-4 transition-all duration-200 cursor-default rounded-xl"
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.background = 'rgba(255,255,255,0.06)';
                      const img = el.querySelector('img') as HTMLImageElement;
                      if (img) img.style.transform = 'scale(1.1)';
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.background = 'transparent';
                      const img = el.querySelector('img') as HTMLImageElement;
                      if (img) img.style.transform = 'scale(1)';
                    }}>
                    <div style={{ height: 54, width: 108, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img
                        src={tool.logo}
                        alt={tool.name}
                        loading="lazy"
                        style={{
                          maxHeight: '100%',
                          maxWidth: '100%',
                          width: 'auto',
                          height: 'auto',
                          objectFit: 'contain',
                          filter: (tool as { invert?: boolean }).invert
                            ? 'brightness(0) invert(1) drop-shadow(0 0 6px rgba(255,255,255,0.3))'
                            : 'brightness(1.15) saturate(1.3) drop-shadow(0 2px 8px rgba(0,0,0,0.4))',
                          transition: 'filter 0.2s ease, transform 0.2s ease',
                        }}
                      />
                    </div>
                    <span className="text-[12px] text-center leading-tight font-medium"
                      style={{ color: 'rgba(255,255,255,0.75)' }}>
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>

              </div>{/* /fade wrapper */}
            </div>{/* /card */}

            {/* Below-card navigation */}
            <div className="flex items-center justify-center gap-6 mt-6">
              <button
                onClick={() => navigateStack(-1)}
                aria-label="Previous category"
                className="flex items-center gap-1.5 text-sm transition-all duration-200 hover:translate-x-[-2px] active:scale-95"
                style={{ color: 'rgba(255,255,255,0.35)', background: 'none', border: 'none' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#5FA8FF'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.35)'}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>


              <button
                onClick={() => navigateStack(1)}
                aria-label="Next category"
                className="flex items-center gap-1.5 text-sm transition-all duration-200 hover:translate-x-[2px] active:scale-95"
                style={{ color: 'rgba(255,255,255,0.35)', background: 'none', border: 'none' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#5FA8FF'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.35)'}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            </div>{/* /relative wrapper */}
          </FadeIn>
      </div>
    </section>
  );
}
