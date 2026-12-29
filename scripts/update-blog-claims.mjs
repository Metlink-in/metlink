// Rewords article text that stated results without a source.
// Articles live in MongoDB, so this is run by hand at launch.
//
//   node --env-file=.env scripts/update-blog-claims.mjs           (preview only)
//   node --env-file=.env scripts/update-blog-claims.mjs --apply   (writes, after saving a backup file)
import mongoose from 'mongoose';
import { writeFileSync } from 'node:fs';

// Each line rule replaces the whole line that starts with `start`.
const UPDATES = {
  'roi-of-ai-automation-case-studies-2026': {
    title: 'AI Automation ROI: What to Measure in Restaurants, Clinics and Real Estate',
    excerpt: 'How to judge the return from AI automation in restaurants, clinics, real estate teams and online stores, and how to estimate it with your own numbers.',
    lines: [
      ['"What\'s the actual ROI?"', '"What\'s the actual ROI?" is the first question every business asks before investing in AI automation, and fair enough. The honest answer depends on your own volumes. Here is what to aim for and measure in each industry.'],
      ['- **WhatsApp ordering bots**', '- **WhatsApp ordering bots**: the goal is to take orders even when nobody can answer the phone. Measure orders per day and missed calls.'],
      ['- **Automated table reservation systems**', '- **Automated table reservation systems**: the goal is fewer no-shows. Measure booked tables against guests who arrive.'],
      ['- **Automated patient reminders**', '- **Automated patient reminders**: the goal is fewer missed appointments. Measure your no-show rate before and after.'],
      ['- **AI clinic chatbots**', '- **AI clinic chatbots**: the goal is to answer routine questions about hours, fees and procedures without tying up reception staff.'],
      ['- **AI lead qualification**', '- **AI lead qualification**: the goal is that serious buyers never wait. Measure response time and the share of leads that book a visit.'],
      ['- **Automated follow-up workflows**', '- **Automated follow-up workflows**: the goal is to reach again the leads who visited but did not buy.'],
      ['- **Abandoned cart recovery automation**', '- **Abandoned cart recovery automation**: the goal is to win back some carts that would otherwise be lost. Measure recovered orders.'],
      ['- **AI product recommendations**', '- **AI product recommendations**: the goal is a higher average order value by showing relevant items.'],
    ],
  },
  'whatsapp-ai-chatbot-customer-support': {
    excerpt: 'Why WhatsApp has become a common support channel, what an AI assistant can do on it, and how restaurants, real estate teams and clinics can use it.',
    lines: [
      ['- **70%', '- **Routine questions answered** without waiting for a person'],
      ['A working WhatsApp AI assistant', 'A working WhatsApp AI assistant typically requires: a WhatsApp Business API connection, a knowledge base of your products, services and policies, integration with your booking or CRM system, and a clear path to hand over to a person.'],
    ],
  },
  'llm-rag-enterprise-guide': {
    excerpt: 'RAG sounds simple in tutorials, but building it for business use is a different challenge. Here are lessons on making it ready for production.',
    lines: [
      ['RAG systems are powerful', 'RAG systems are powerful, but the jump from a proof of concept to a production system that business users trust is large. Here is what to plan for.'],
      ['A 97%-accurate', 'An accurate system that answers slowly will still be abandoned. Optimise with async retrieval, response streaming and pre-computed embeddings.'],
    ],
  },
  'rpa-vs-ai-agents-automation-2026': {
    lines: [
      ['"Should we use RPA or AI agents?"', '"Should we use RPA or AI agents?" is a common question for businesses planning automation. Most need both, but for different jobs. Here is how to tell which is right for each process.'],
    ],
  },
  'performance-marketing-roas-guide': {
    excerpt: 'Meta, Google, LinkedIn and TikTok each have their own bidding logic. Here is a framework for planning and measuring return on ad spend across paid channels.',
    lines: [
      ['- UGC-style videos', '- UGC-style videos, which are worth testing against polished ads'],
    ],
  },
  'ai-automation-business-2025': {
    excerpt: 'From document processing to predictive workflows: how businesses can use AI automation to cut manual work and grow without adding the same amount of headcount.',
    lines: [
      ['- **60%', '- **Lower operating cost** for repetitive work'],
      ['- **3x', '- **Faster process completion**'],
      ['- **95%', '- **Fewer errors** on tasks that needed manual review'],
      ['The best starting point', 'The best starting point is always your highest-volume, most repetitive processes. Invoice processing, customer onboarding and IT ticket routing are common first choices.'],
    ],
  },
};

const apply = process.argv.includes('--apply');
if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not set. Run with --env-file=.env');

await mongoose.connect(process.env.MONGODB_URI);
const posts = mongoose.connection.db.collection('blogposts');
const backup = [];

for (const [slug, rule] of Object.entries(UPDATES)) {
  const post = await posts.findOne({ slug });
  if (!post) { console.log(`SKIP ${slug}: not found`); continue; }
  const lines = post.content.split('\n');
  const set = {};
  for (const [start, next] of rule.lines) {
    const i = lines.findIndex(l => l.startsWith(start));
    if (i === -1) { console.log(`  ${slug}: no line starts with "${start}"`); continue; }
    if (lines[i] !== next) { lines[i] = next; set.content = true; }
  }
  if (set.content) set.content = lines.join('\n');
  for (const field of ['title', 'excerpt']) if (rule[field] && rule[field] !== post[field]) set[field] = rule[field];
  if (!Object.keys(set).length) { console.log(`OK   ${slug}: nothing to change`); continue; }
  console.log(`${apply ? 'EDIT' : 'WOULD EDIT'} ${slug}: ${Object.keys(set).join(', ')}`);
  backup.push(post);
  if (apply) await posts.updateOne({ _id: post._id }, { $set: { ...set, updatedAt: new Date() } });
}

if (apply && backup.length) {
  const file = `blog-backup-${new Date().toISOString().replace(/[:.]/g, '-')}.json`;
  writeFileSync(file, JSON.stringify(backup, null, 2));
  console.log(`Previous text saved to ${file}`);
}
await mongoose.disconnect();
