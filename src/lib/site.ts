import { projects, type Project } from '@/data/projects';
import portrait from '@/assets/chester-profile-professional.png';

export const siteUrl = 'https://chesautomate-portfolio.pages.dev';
export const views = ['home', 'projects', 'experience', 'services', 'credentials', 'about', 'contact'] as const;
export type View = typeof views[number];
export const viewPath = (view: View) => view === 'home' ? '/' : `/${view}/`;
export const projectPath = (project: Project) => `/projects/${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}/`;

const viewMetadata: Record<View, { title: string; description: string }> = {
  home: { title: 'AI Automation Specialist | Chester Wapanio', description: 'Chester Wapanio builds AI automations that catch missed calls, revive quiet leads and flag invoice mistakes, in n8n, Make, Zapier and GoHighLevel.' },
  projects: { title: 'Automation Projects | Chester Wapanio', description: `Four tested case studies (an AI voice receptionist, lead reactivation, supplier invoice review and a booking handoff), plus ${projects.length} workflows in n8n, Make, Zapier and GoHighLevel.` },
  experience: { title: 'Automation Work Experience | Chester Wapanio', description: 'Automation Logic Specialist contract experience: 50+ workflows built to written briefs and tested across Zapier, Make and n8n.' },
  services: { title: 'AI Automation Services | Chester Wapanio', description: 'AI voice receptionists, lead follow-up, invoice checks, sales-to-team handoffs, CRM setup and integrations, built in n8n, Make, Zapier and GoHighLevel.' },
  credentials: { title: 'Automation Training & Credentials | Chester Wapanio', description: 'Course certificates in n8n, GoHighLevel, Make and Zapier, plus prompt engineering.' },
  about: { title: 'About Chester Wapanio | AI Automation Specialist', description: 'Meet Chester Wapanio, an AI Automation Specialist in Bohol, Philippines, building tested automations for client projects and remote teams.' },
  contact: { title: 'Book a Free Call | Chester Wapanio', description: 'Book a free 30-minute call with Chester Wapanio to find the first process worth automating in your business.' },
};

export function resolveRoute(pathname: string): { view: View; project?: Project; notFound?: boolean } {
  const path = pathname === '/' ? '/' : `${pathname.replace(/\/+$/, '')}/`;
  const project = projects.find(item => projectPath(item) === path);
  if (project) return { view: 'projects', project };
  const view = views.find(item => viewPath(item) === path);
  return view ? { view } : { view: 'home', notFound: true };
}

export const sitePaths = [...views.map(viewPath), ...projects.map(projectPath)];

export function pageMetadata(pathname: string) {
  const route = resolveRoute(pathname);
  const path = route.notFound ? '/404.html' : route.project ? projectPath(route.project) : viewPath(route.view);
  const metadata = route.notFound
    ? { title: 'Page not found | Chester Wapanio', description: 'Explore Chester Wapanio’s automation portfolio, services and experience.' }
    : route.project
      ? { title: `${route.project.title} | Chester Wapanio`, description: route.project.description || `${route.project.title}: a ${route.project.platform} workflow built by Chester Wapanio. See the full diagram and every step.` }
      : viewMetadata[route.view];
  return { ...metadata, url: siteUrl + path, image: siteUrl + portrait, noindex: !!route.notFound };
}

export function pageStructuredData(pathname: string) {
  const meta = pageMetadata(pathname);
  const { project } = resolveRoute(pathname);
  const personId = `${siteUrl}/#chester-wapanio`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: `${siteUrl}/`, name: 'ChesAutomate', inLanguage: 'en', publisher: { '@id': personId } },
      { '@type': 'Person', '@id': personId, name: 'Chester Wapanio', url: `${siteUrl}/about/`, image: meta.image, jobTitle: 'AI Automation Specialist', email: 'mailto:chesautomate@gmail.com', address: { '@type': 'PostalAddress', addressLocality: 'Bohol', addressCountry: 'PH' }, sameAs: ['https://www.linkedin.com/in/chester-wapanio-79130138b', 'https://www.onlinejobs.ph/jobseekers/info/3858644'], knowsAbout: ['CRM automation', 'n8n', 'Make', 'Zapier', 'GoHighLevel', 'API integrations', 'AI workflow automation'] },
      { '@type': 'WebPage', '@id': meta.url, url: meta.url, name: meta.title, description: meta.description, isPartOf: { '@id': `${siteUrl}/#website` }, about: { '@id': personId }, ...(project ? { mainEntity: { '@id': `${meta.url}#project` } } : {}) },
      ...(project ? [{ '@type': 'CreativeWork', '@id': `${meta.url}#project`, name: project.title, description: meta.description, url: meta.url, creator: { '@id': personId }, genre: 'Independent automation build', keywords: [project.platform, ...(project.tags || [])], image: siteUrl + project.image }] : []),
    ],
  };
}

export function updatePageMetadata(pathname: string) {
  const meta = pageMetadata(pathname);
  document.title = meta.title;
  const values: Record<string, string> = {
    'meta[name="description"]': meta.description,
    'meta[property="og:title"]': meta.title,
    'meta[property="og:description"]': meta.description,
    'meta[property="og:url"]': meta.url,
    'meta[property="og:image"]': meta.image,
    'meta[name="twitter:title"]': meta.title,
    'meta[name="twitter:description"]': meta.description,
    'meta[name="twitter:image"]': meta.image,
    'meta[name="robots"]': meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  };
  Object.entries(values).forEach(([selector, content]) => document.querySelector(selector)?.setAttribute('content', content));
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', meta.url);
  const schema = document.querySelector('#site-schema');
  if (schema) schema.textContent = JSON.stringify(pageStructuredData(pathname));
}
