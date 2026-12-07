// Build-time generator for /llms-full.txt — the entire site content as one
// markdown document (the "expanded" variant of llmstxt.org). AI assistants can
// ingest everything about the business from a single fetch.
import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { pageUrl } from '../config/schema';

const h = (level: number, text: string) => `${'#'.repeat(level)} ${text}`;

export const GET: APIRoute = () => {
  const sections: string[] = [];

  sections.push(
    h(1, site.name),
    '',
    `> ${site.description}`,
    '',
    `URL: ${pageUrl('/')}`,
    `Email: ${site.email}`,
    `Phone: ${site.phone}`,
    `Address: ${site.address}`,
    `Slogan: ${site.tagline}`,
    ...site.socials.map((s) => `${s.label}: ${s.href}`),
    '',
  );

  sections.push(h(2, 'Overview'), '', site.footerBlurb, '');

  sections.push(h(2, 'Services'), '');
  for (const service of site.services) {
    sections.push(h(3, service.title), '', service.description, '', 'Deliverables:');
    for (const item of service.deliverables) sections.push(`- ${item}`);
    sections.push('');
  }

  sections.push(
    h(2, 'Our process'),
    '',
    ...site.process.flatMap((step) => [
      `${step.step} — ${step.title}: ${step.description}`,
      '',
    ]),
  );

  sections.push(h(2, 'About'), '');
  for (const paragraph of site.about.story) sections.push(paragraph, '');
  sections.push(`Quote: "${site.about.pullQuote}"`, '');
  for (const fact of site.about.facts) sections.push(`${fact.label}: ${fact.value}`);
  sections.push('');

  sections.push(h(2, 'Values'), '');
  for (const value of site.values)
    sections.push(`**${value.title}** — ${value.description}`, '');

  sections.push(h(2, 'Team'), '');
  for (const member of site.team)
    sections.push(
      `**${member.name}** — ${member.role}. ${member.bio}`,
      '',
    );

  sections.push(h(2, 'Testimonials'), '');
  for (const t of site.testimonials)
    sections.push(`> "${t.quote}" — ${t.name}, ${t.role}`, '');

  sections.push(h(2, 'Frequently asked questions'), '');
  for (const faq of site.faqs) sections.push(`**${faq.question}**`, '', faq.answer, '');

  sections.push(
    h(2, 'Contact'),
    '',
    `- Email: ${site.email}`,
    `- Phone: ${site.phone} (Mon–Fri, 9am–5pm PT)`,
    `- Address: ${site.address} (by appointment)`,
    '- What happens next: we reply within one business day, a 30-minute intro call follows, and you receive a fixed proposal within a week — no obligation.',
    '',
    `Full contact page: ${pageUrl('contact')}`,
    '',
  );

  const md = sections.join('\n');
  return new Response(md, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
