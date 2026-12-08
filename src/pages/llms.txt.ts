// Build-time generator for /llms.txt (https://llmstxt.org/).
// A concise, markdown overview of the site so LLM-based assistants can
// ingest the essentials — who we are, what we offer, how to contact us —
// without crawling every page.
import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { pageUrl } from '../config/schema';

const founded = site.about.facts.find((fact) => fact.label === 'Founded')?.value;
const hq = site.about.facts.find((fact) => fact.label === 'Headquarters')?.value;

export const GET: APIRoute = () => {
  const md = `# ${site.name}

> ${site.description} Based in ${hq ?? 'Portland, OR'}${founded ? `, founded in ${founded}` : ''}.

Contact: ${site.email} · ${site.phone} · ${site.address}
Typical engagement: ${site.priceRange}. Marketing websites launch in 6–10 weeks.
Team: ${site.about.facts.find((f) => f.label === 'Team size')?.value ?? 'small team'} · ${
    site.about.facts.find((f) => f.label === 'Clients served')?.value ?? '140+'
  } clients served · 96% of clients return or refer.

## Pages

- [Home](${pageUrl('/')}): Hero, services overview, process, testimonials, call to action.
- [Services](${pageUrl('services')}): Full service breakdown with deliverables, plus FAQ covering pricing, timelines, process, working with small businesses, post-launch support, and ownership.
- [About](${pageUrl('about')}): Studio story, values, and team.
- [Contact](${pageUrl('contact')}): Contact form, direct contact methods, and what happens next.

## Services

${site.services.map((s) => `- **${s.title}**: ${s.description} Deliverables: ${s.deliverables.join(', ')}.`).join('\n')}

## FAQ

${site.faqs.map((f) => `- **${f.question}** ${f.answer}`).join('\n')}

## Links

- [llms-full.txt](${pageUrl('llms-full.txt')}): the complete site content in one file.
- [Sitemap](${pageUrl('sitemap-index.xml')}): XML sitemap for search engines.
`;

  return new Response(md, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
