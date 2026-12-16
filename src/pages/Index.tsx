import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award, Bot, BriefcaseBusiness, CalendarDays, Check, ChevronRight, CircleUserRound, Clock, Copy, ExternalLink,
  FolderKanban, Globe, Home, Layers3, Linkedin, Mail, MapPin, Menu, MessageCircle, Network,
  Phone, Puzzle, Receipt, Workflow, X,
} from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import ProjectPage from '@/components/ProjectPage';
import ProofFeed, { type ProofFeedItem } from '@/components/ProofFeed';
import LetsWorkTogether from '@/components/LetsWorkTogether';
import { resolveRoute, viewPath, projectPath, updatePageMetadata, views, type View } from '@/lib/site';
import { followInternalLink } from '@/lib/navigation';
import FeaturedCaseStudies from '@/components/FeaturedCaseStudies';
import { ToolDock, type ToolDockItem } from '@/components/ui/ToolDock';
import { Platform, Project, projects } from '@/data/projects';
import profile from '@/assets/chester-profile-professional-480.webp';
import smallProfile from '@/assets/chester-profile-professional-144.webp';
import n8nLogo from '@/assets/logos/n8n.png';
import makeLogo from '@/assets/logos/make.png';
import zapierLogo from '@/assets/logos/zapier.jpg';
import highlevelLogo from '@/assets/logos/highlevel.png';
import claudeIcon from '@/assets/tool-icons/claude.svg';
import codexIcon from '@/assets/tool-icons/openai.svg';
import hubspotIcon from '@/assets/tool-icons/vector/hubspot.svg';
import asanaIcon from '@/assets/tool-icons/vector/asana.svg';
import airtableIcon from '@/assets/tool-icons/vector/airtable.svg';
import slackIcon from '@/assets/tool-icons/vector/slack.svg';
import trelloIcon from '@/assets/tool-icons/vector/trello.svg';
import xeroIcon from '@/assets/tool-icons/vector/xero.svg';
import supabaseIcon from '@/assets/tool-icons/vector/supabase.svg';
import lovableIcon from '@/assets/tool-icons/vector/lovable.svg';
import googleIcon from '@/assets/tool-icons/vector/google-workspace.svg';
import vapiIcon from '@/assets/tool-icons/vector/vapi.svg';
import zohoIcon from '@/assets/tool-icons/vector/zoho.svg';
import makeCert from '@/assets/certificates/make-cert.png';
import zapierCert from '@/assets/certificates/zapier-cert.png';
import n8nCert from '@/assets/certificates/n8n-cert.png';
import ghlCert from '@/assets/certificates/ghl-cert.png';
import promptCert from '@/assets/certificates/prompt-engineering-cert.png';
import '@/dashboard.css';
import '@/experience.css';
import '@/copy-refresh.css';
import '@/tone-cards.css';
import '@/page-transition.css';


const emailAddress = 'chesautomate@gmail.com';
const gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=chesautomate@gmail.com&su=Portfolio%20Inquiry';
const outlookUrl = 'https://outlook.office.com/mail/deeplink/compose?to=chesautomate@gmail.com&subject=Portfolio%20Inquiry';
const whatsappUrl = 'https://wa.me/639125033533?text=Hi%20Chester%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20automation%20project.';
const bookingUrl = 'https://calendly.com/chesautomate/30min';
const bookingEmbedUrl = `${bookingUrl}?embed_domain=chesautomate-portfolio.pages.dev&embed_type=Inline&hide_event_type_details=1`;

const navigation: { id: View; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'experience', label: 'Experience', icon: BriefcaseBusiness },
  { id: 'services', label: 'Services', icon: Layers3 },
  { id: 'credentials', label: 'Credentials', icon: Award },
  { id: 'about', label: 'About', icon: CircleUserRound },
  { id: 'contact', label: 'Book a call', icon: CalendarDays },
];

const platforms: { name: Platform; logo: string; className: string }[] = [
  { name: 'n8n', logo: n8nLogo, className: 'n8n' },
  { name: 'Make', logo: makeLogo, className: 'make' },
  { name: 'Zapier', logo: zapierLogo, className: 'zapier' },
  { name: 'GoHighLevel', logo: highlevelLogo, className: 'highlevel' },
];

const supportingTools: ToolDockItem[] = [
  { label: 'HubSpot', icon: hubspotIcon, background: '#ffffff', scale: 74 },
  { label: 'Asana', icon: asanaIcon, background: '#ffffff', scale: 60 },
  { label: 'Airtable', icon: airtableIcon, background: '#ffffff', scale: 68 },
  { label: 'Slack', icon: slackIcon, background: '#ffffff', scale: 66 },
  { label: 'Trello', icon: trelloIcon, background: '#ffffff', scale: 70 },
  { label: 'Xero', icon: xeroIcon, background: '#ffffff', scale: 68 },
  { label: 'Supabase', icon: supabaseIcon, background: '#111111', scale: 70 },
  { label: 'Lovable', icon: lovableIcon, background: '#f7f4ee', scale: 78 },
  { label: 'Google Workspace', icon: googleIcon, background: '#ffffff', scale: 70 },
  { label: 'Vapi', icon: vapiIcon, background: '#000714', scale: 100 },
  { label: 'Zoho', icon: zohoIcon, background: '#ffffff', scale: 82 },
  { label: 'Claude', icon: claudeIcon, background: '#d97757', invert: true },
  { label: 'Codex', icon: codexIcon, background: '#222222', invert: true },
];

type Service = { icon: typeof Home; title: string; kind: string; text: string; proofLabel: string; proofProject?: string; proofPlatform?: 'All' | Platform };

const services: Service[] = [
  { icon: Phone, title: 'Catch the calls you can’t answer', kind: 'AI voice receptionist', text: 'Answers new inquiries, books callbacks on your calendar and emails you the caller’s details.', proofLabel: 'See ClearNest', proofProject: 'ClearNest — AI Receptionist' },
  { icon: Bot, title: 'Win back leads that went quiet', kind: 'Lead follow-up and reactivation', text: 'Sends personal check-ins, sorts the replies with AI and alerts your team when someone’s ready to talk.', proofLabel: 'See Lead Reactivation', proofProject: 'AI-Powered Lead Reactivation' },
  { icon: Receipt, title: 'Catch invoice mistakes before you pay', kind: 'Invoice and document checks', text: 'Compares supplier invoices with your accounting records and flags the differences.', proofLabel: 'See Supplier Invoice Review', proofProject: 'Supplier Invoice Review' },
  { icon: Workflow, title: 'Start work as soon as a deal closes', kind: 'Sales-to-team handoffs', text: 'Turns a won deal into a ready-to-work record, with staff approval for later changes.', proofLabel: 'See Northline', proofProject: 'Northline — Booking Automation' },
  { icon: Network, title: 'Keep leads moving in your CRM', kind: 'CRM and lead management', text: 'GoHighLevel pipelines, forms and follow-up sequences, so leads don’t sit untouched.', proofLabel: 'See the GoHighLevel workflows', proofPlatform: 'GoHighLevel' },
  { icon: Puzzle, title: 'Make your tools talk to each other', kind: 'Integrations and data sync', text: 'Connects tools through webhooks and APIs, even without a ready-made integration, and keeps your CRM, email and spreadsheets in sync.', proofLabel: 'Browse the project library', proofPlatform: 'All' },
];

const proofResults: ProofFeedItem[] = [
  { icon: Phone, tone: 'sky', label: 'AI receptionist', text: 'Booked a callback for a new customer while the owner was on a job' },
  { icon: Receipt, tone: 'sand', label: 'Invoice review', text: 'Caught a possible $180 overpayment on a supplier invoice' },
  { icon: MessageCircle, tone: 'sage', label: 'Lead reactivation', text: 'Got a lead who’d gone quiet to reply, “We’re ready to move forward”' },
  { icon: CalendarDays, tone: 'lavender', label: 'Event handoff', text: 'Turned a won deal into a ready-to-plan event record, with nothing retyped' },
];

const certificates = [
  { title: 'AI Automation with n8n', platform: 'n8n', image: n8nCert },
  { title: 'HighLevel CRM Full Training', platform: 'GoHighLevel', image: ghlCert },
  { title: 'No Code Automation with Make.com', platform: 'Make', image: makeCert },
  { title: 'No Code Automation with Zapier', platform: 'Zapier', image: zapierCert },
  { title: 'Prompt Engineering', platform: 'AI Skills', image: promptCert },
];

export default function Index({ initialPath = '/' }: { initialPath?: string }) {
  const [path, setPath] = useState(initialPath);
  const { view, project: routeProject, notFound } = resolveRoute(path);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<(typeof certificates)[number] | null>(null);
  const [emailDialogOpen, setEmailDialogOpen] = useState(false);
  const dialogOpener = useRef<HTMLButtonElement | null>(null);
  const [platform, setPlatform] = useState<'All' | Platform>('All');

  useEffect(() => {
    if (!menuOpen || emailDialogOpen || selectedCertificate) return;
    const dismissMenu = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented || !menuToggle.current?.getClientRects().length) return;
      setMenuOpen(false);
      menuToggle.current.focus();
    };
    document.addEventListener('keydown', dismissMenu);
    return () => document.removeEventListener('keydown', dismissMenu);
  }, [menuOpen, emailDialogOpen, selectedCertificate]);

  useEffect(() => {
    const syncLocation = () => {
      const legacyView = window.location.hash.slice(1) as View;
      if (views.includes(legacyView)) {
        const next = viewPath(legacyView);
        window.history.replaceState(null, '', next);
        setPath(next);
      } else {
        setPath(window.location.pathname);
      }
      setMenuOpen(false);
    };
    syncLocation();
    window.addEventListener('popstate', syncLocation);
    window.addEventListener('hashchange', syncLocation);
    return () => {
      window.removeEventListener('popstate', syncLocation);
      window.removeEventListener('hashchange', syncLocation);
    };
  }, []);

  useEffect(() => { updatePageMetadata(path); }, [path]);

  // Page change, same feel as the "Let's work together" click: the current page lifts and fades,
  // then the next one rises in. Reduce Motion swaps instantly. See page-transition.css.
  const [transition, setTransition] = useState<'out' | null>(null);
  const transitionTimer = useRef<number>();
  useEffect(() => () => window.clearTimeout(transitionTimer.current), []);
  const navigateTo = (next: string) => {
    setMenuOpen(false);
    window.clearTimeout(transitionTimer.current);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const swap = () => {
      window.history.pushState(null, '', next);
      setPath(next);
      setTransition(null);
      requestAnimationFrame(() => {
        document.getElementById('dashboard-main')?.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: 'auto' });
      });
    };
    if (still) return swap();
    setTransition('out');
    transitionTimer.current = window.setTimeout(swap, 160);
  };
  const navigate = (next: View) => navigateTo(viewPath(next));
  const openProject = (project: Project) => navigateTo(projectPath(project));
  const restoreDialogFocus = (event: Event) => {
    if (dialogOpener.current?.isConnected) {
      event.preventDefault();
      dialogOpener.current.focus({ preventScroll: true });
    }
  };

  const filteredProjects = useMemo(
    () => platform === 'All' ? projects : projects.filter(project => project.platform === platform),
    [platform],
  );

  return (
    <div className="portfolio-app">
      <a className="dashboard-skip" href="#dashboard-main">Skip to content</a>
      <aside className={`profile-sidebar ${menuOpen ? 'is-open' : ''}`}>
        <div className="profile-block">
          <img className="profile-photo" src={profile} srcSet={`${smallProfile} 144w, ${profile} 480w`} sizes="(max-width: 1200px) 48px, (min-width: 1600px) 159px, 132px" alt="Chester Wapanio" />
          <div><p className="profile-name">Chester Wapanio</p><p>AI Automation Specialist</p></div>
          <button ref={menuToggle} className="mobile-menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-controls="portfolio-navigation" aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
        <div className="profile-location"><MapPin size={16} /> Bohol, Philippines · Remote</div>
        <div className="profile-socials" aria-label="Professional profiles">
          <button type="button" aria-label="Email Chester" aria-haspopup="dialog" onClick={event => {
            dialogOpener.current = event.currentTarget;
            setEmailDialogOpen(true);
          }}><Mail /></button>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Message Chester on WhatsApp"><MessageCircle /></a>
          <a href="https://www.linkedin.com/in/chester-wapanio-79130138b" target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin /></a>
          <a href="https://www.onlinejobs.ph/jobseekers/info/3858644" target="_blank" rel="noreferrer" aria-label="OnlineJobs profile"><BriefcaseBusiness /></a>
        </div>
        <div className="sidebar-rule" />
        <nav id="portfolio-navigation" className="sidebar-nav" aria-label="Portfolio sections">
          {navigation.map(item => { const Icon = item.icon; return <a key={item.id} href={viewPath(item.id)} className={view === item.id ? 'active' : ''} aria-current={view === item.id && !notFound ? 'page' : undefined} onClick={event => followInternalLink(event, () => navigate(item.id))}><Icon /><span>{item.label}</span></a>; })}
        </nav>
        <p className="sidebar-foot">© 2026 Chester Wapanio</p>
      </aside>

      <main id="dashboard-main" className="dashboard-main" tabIndex={-1} data-transition={transition ?? undefined}>
        {/* Keyed by path so every page change mounts fresh content and plays the rise-in, even between two project pages. */}
        <Fragment key={path}>
        {notFound ? <div className="view-shell"><PageHeading eyebrow="404" title="This page took a wrong turn." text="Good automations plan for that too. Head back home or explore the case studies." /><a className="primary-action" href="/" onClick={event => followInternalLink(event, () => navigate('home'))}>Back to home</a></div> : routeProject ? <ProjectPage project={routeProject} onBack={() => navigate('projects')} onDiscuss={() => navigate('contact')} /> : <>
        {view === 'home' && <HomeView navigate={navigate} onProject={openProject} />}
        {view === 'projects' && <ProjectsView platform={platform} setPlatform={setPlatform} projects={filteredProjects} onProject={openProject} />}
        {view === 'experience' && <ExperienceView navigate={navigate} onProject={openProject} />}
        {view === 'services' && <ServicesView navigate={navigate} onProject={openProject} onLibrary={next => { setPlatform(next); navigate('projects'); }} />}
        {view === 'credentials' && <CredentialsView onCertificate={(certificate, opener) => {
          dialogOpener.current = opener;
          setSelectedCertificate(certificate);
        }} />}
        {view === 'about' && <AboutView navigate={navigate} />}
        {view === 'contact' && <ContactView />}
        </>}
        </Fragment>
      </main>

      <Dialog open={!!selectedCertificate} onOpenChange={(open) => { if (!open) setSelectedCertificate(null); }}>
        <DialogContent className="dashboard-certificate-dialog" onCloseAutoFocus={restoreDialogFocus}>{selectedCertificate && <><DialogTitle>{selectedCertificate.title}</DialogTitle><DialogDescription>{selectedCertificate.platform} · Training certificate</DialogDescription><img src={selectedCertificate.image} alt={`${selectedCertificate.title} certificate`} /><a href={selectedCertificate.image} target="_blank" rel="noreferrer">Open full-resolution certificate <ExternalLink size={15} /></a></>}</DialogContent>
      </Dialog>
      <EmailDialog open={emailDialogOpen} onOpenChange={setEmailDialogOpen} onCloseAutoFocus={restoreDialogFocus} />
    </div>
  );
}

function PageHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <header className="page-heading"><span>{eyebrow}</span><h1>{title}</h1><p>{text}</p></header>;
}

function HomeView({ navigate, onProject }: { navigate: (view: View) => void; onProject: (project: Project) => void }) {
  const featuredProjects = projects.filter(project => project.featured);
  return <div className="view-shell home-view">
    <section className="home-intro"><div className="intro-copy"><span className="availability-badge"><i /> Taking on new automation projects</span><span className="eyebrow">AI AUTOMATION FOR BUSY TEAMS</span><h1>Stop losing money <span>in the gaps.</span></h1><p>Missed calls. Leads that go quiet. Invoices nobody double-checks. I build AI automations in n8n, Make, Zapier and GoHighLevel that catch them, tested on the messy cases, with your team in charge of the decisions that matter.</p><div className="hero-actions"><a className="primary-action" href="/contact/" onClick={event => followInternalLink(event, () => navigate('contact'))}>Book a free call</a><a className="secondary-action" href="/projects/" onClick={event => followInternalLink(event, () => navigate('projects'))}>See the results</a></div></div><aside className="hero-proof" aria-label="My work at a glance"><span className="card-kicker">MY WORK AT A GLANCE</span><div className="proof-stats"><div><strong>{featuredProjects.length}</strong><span>Case studies</span></div><div><strong>3</strong><span>Video walkthroughs</span></div><div><strong>50+</strong><span>Automations built</span></div></div><ProofFeed items={proofResults} /></aside></section>
    <section className="tool-rail" aria-label="Automation platforms"><div className="tool-rail-label"><span>CORE TOOLKIT</span><strong>Platforms I build with</strong></div><div className="tool-rail-marquee"><div className="tool-rail-track">{[...platforms, ...platforms, ...platforms].map((item, index) => <div className={`tool-logo ${item.className}`} key={`${item.name}-${index}`} aria-hidden={index >= platforms.length}><img src={item.logo} alt={index < platforms.length ? item.name : ''} /></div>)}</div></div></section>
    <FeaturedCaseStudies projects={featuredProjects} onProject={onProject} />
    <section className="supporting-tools" aria-labelledby="supporting-tools-title">
      <div className="supporting-tools-copy">
        <span>CONNECTED ECOSYSTEM</span>
        <h3 id="supporting-tools-title">Tools I work with, and more</h3>
        <p>If your business runs on it, there’s usually a way to connect it.</p>
      </div>
      <ToolDock items={supportingTools} />
    </section>
    <section className="bento-grid" aria-label="Portfolio overview">
      <button className="bento-card experience-card" type="button" onClick={() => navigate('experience')}><span className="card-icon"><BriefcaseBusiness /></span><span className="card-kicker">CONTRACT EXPERIENCE</span><h3>50+ workflows built and tested on contract.</h3><p>Built to written briefs and reviewed against acceptance criteria across Zapier, Make and n8n.</p><div className="mini-platforms"><span>Zapier</span><span>Make</span><span>n8n</span></div><span className="card-link">Explore my experience <ChevronRight /></span></button>
      <button className="bento-card projects-card" type="button" onClick={() => navigate('projects')}><span className="card-icon"><FolderKanban /></span><span className="card-kicker">PROJECT LIBRARY</span><strong className="big-number">{projects.length}</strong><h3>Workflows to explore</h3><div className="mini-platforms"><span>n8n</span><span>Make</span><span>Zapier</span><span>GHL</span></div></button>
      <button className="bento-card services-card" type="button" onClick={() => navigate('services')}><span className="card-icon"><Layers3 /></span><span className="card-kicker">SERVICES</span><h3>What I can fix for you</h3><ol>{services.slice(0, 5).map((service, index) => <li key={service.title}><span>{service.title}</span><small>0{index + 1}</small></li>)}</ol></button>
      <button className="bento-card credentials-card" type="button" onClick={() => navigate('credentials')}><span className="card-icon"><Award /></span><span className="card-kicker">CREDENTIALS</span><h3>Training behind the work</h3><div className="cert-preview"><img src={n8nCert} alt="Complete n8n training certificate preview" /></div><span className="credential-card-link">View all credentials <ChevronRight /></span></button>
      <button className="bento-card contact-card" type="button" onClick={() => navigate('contact')}><span className="card-icon"><Mail /></span><span className="card-kicker">AVAILABLE FOR OPPORTUNITIES</span><h3>What’s one task your team repeats every day?</h3><p>That’s usually the best place to start. Let’s talk about it.</p></button>
    </section>
    <LetsWorkTogether href={viewPath('contact')} onBook={() => navigate('contact')} />
  </div>;
}

function ProjectsView({ platform, setPlatform, projects: visibleProjects, onProject }: { platform: 'All' | Platform; setPlatform: (platform: 'All' | Platform) => void; projects: Project[]; onProject: (project: Project) => void }) {
  const filters: ('All' | Platform)[] = ['All', 'n8n', 'Make', 'Zapier', 'GoHighLevel'];
  return <div className="view-shell projects-view"><PageHeading eyebrow="PROJECTS" title="See it working before you hire me." text={`Start with the four case studies, each with a tested result. Then browse all ${projects.length} workflows across n8n, Make, Zapier and GoHighLevel.`} /><div className="project-filters" role="group" aria-label="Filter projects by platform">{filters.map(filter => <button type="button" key={filter} data-platform={filter} className={platform === filter ? 'active' : ''} onClick={() => setPlatform(filter)}>{filter}</button>)}</div><div className="dashboard-project-grid">{visibleProjects.map(project => <a className="dashboard-project-card" data-platform={project.platform} href={projectPath(project)} key={`${project.platform}-${project.title}`} onClick={event => followInternalLink(event, () => onProject(project))}><div className="project-image"><img src={project.image} alt={`${project.title} workflow`} loading="lazy" /></div><div className="project-card-body"><span>{project.platform}</span><h3>{project.title}</h3><p>{project.description || `A ${project.platform} workflow I built. Open it to see every step.`}</p><small>View workflow <ChevronRight /></small></div></a>)}</div></div>;
}

function ExperienceView({ navigate, onProject }: { navigate: (view: View) => void; onProject: (project: Project) => void }) {
  const clearNest = projects.find(project => project.title.startsWith('ClearNest'));
  const responsibilities = [
    { icon: Workflow, title: 'Briefs into working logic', text: 'Turned written briefs into multi-step workflows with branches, lookups and handoffs between apps.' },
    { icon: Network, title: 'Clean data, connected apps', text: 'Cleaned and reformatted incoming data, used formulas for calculations, and connected apps through REST APIs and webhooks.' },
    { icon: Check, title: 'Tested before handover', text: 'Tested normal, missing and invalid inputs, checked each step’s output, and confirmed results matched the brief.' },
    { icon: FolderKanban, title: 'Ready for review', text: 'Packaged workflows with exports and written documentation so reviewers could check them against the brief.' },
  ];

  return <div className="view-shell experience-view">
    <PageHeading eyebrow="EXPERIENCE" title="50+ workflows. Built to a brief. Tested on the messy cases." text="Contract automation work across Zapier, Make and n8n." />
    <article className="experience-engagement" aria-labelledby="experience-role">
      <div className="experience-summary">
        <div className="experience-label"><BriefcaseBusiness size={16} /><span>COMPLETED CONTRACT</span></div>
        <h3 id="experience-role">Automation Logic Specialist — Contract</h3>
        <p className="experience-description">On contract, I turned written business briefs into 50+ working automations across Zapier, Make and n8n. I tested them with normal, missing and invalid inputs, then handed them over with exports and documentation, reviewed against acceptance criteria.</p>
        <div className="experience-stack" aria-label="Contract tools"><span>Zapier</span><span>Make</span><span>n8n</span><span>REST APIs</span><span>Webhooks</span></div>
      </div>
      <aside className="experience-scope" aria-label="Contract scope">
        <div><strong>50+</strong><span>Workflows built and tested</span></div>
        <div><strong>3</strong><span>Automation platforms</span></div>
        <p>Contract work only. My own builds are in Projects.</p>
      </aside>
    </article>
    <p className="experience-confidentiality">Contract details stay private, so the case studies on this site are my own independent builds.</p>
    {clearNest && <a className="experience-insight experience-insight-link" href={projectPath(clearNest)} onClick={event => followInternalLink(event, () => onProject(clearNest))}><strong>See how I build.</strong> Watch the video walkthrough of Alex, the AI receptionist that books callbacks while the owner is busy. <ChevronRight aria-hidden="true" /></a>}
    <section className="experience-responsibilities" aria-labelledby="experience-work-heading">
      <div className="experience-section-heading"><span className="card-kicker">WHAT I DELIVERED</span><h3 id="experience-work-heading">What the work involved</h3></div>
      <div className="experience-work-grid">{responsibilities.map(item => { const Icon = item.icon; return <article className="experience-work-card" key={item.title}><span className="card-icon"><Icon /></span><h4>{item.title}</h4><p>{item.text}</p></article>; })}</div>
    </section>
    <div className="wide-cta"><div className="experience-demo-copy"><span>MY OWN BUILDS</span><h3>See the same approach in my own builds.</h3><p>Four case studies show the problem, the workflow and the tested result.</p></div><div className="experience-actions"><button className="secondary-action" type="button" onClick={() => navigate('projects')}>See the results</button><button className="primary-action" type="button" onClick={() => navigate('contact')}>Book a free call</button></div></div>
  </div>;
}

function ServicesView({ navigate, onProject, onLibrary }: { navigate: (view: View) => void; onProject: (project: Project) => void; onLibrary: (platform: 'All' | Platform) => void }) {
  return <div className="view-shell services-view"><PageHeading eyebrow="SERVICES" title="Close the gaps that cost you customers." text="Each service below is something I’ve already built. Pick the problem that sounds like your week." /><div className="service-dashboard-grid">{services.map((service, index) => {
    const Icon = service.icon;
    const proofProject = service.proofProject ? projects.find(project => project.title === service.proofProject) : undefined;
    return <article className="service-dashboard-card" key={service.title}><div><span className="service-icon"><Icon /></span><small>0{index + 1}</small></div><span className="service-kind">{service.kind}</span><h3>{service.title}</h3><p>{service.text}</p>{proofProject
      ? <a className="service-proof" href={projectPath(proofProject)} onClick={event => followInternalLink(event, () => onProject(proofProject))}>{service.proofLabel} <ChevronRight size={15} aria-hidden="true" /></a>
      : <a className="service-proof" href="/projects/" onClick={event => followInternalLink(event, () => onLibrary(service.proofPlatform ?? 'All'))}>{service.proofLabel} <ChevronRight size={15} aria-hidden="true" /></a>}</article>;
  })}</div><div className="wide-cta"><div><span>NOT SURE WHERE TO START?</span><h3>Tell me about your week, and I’ll tell you what to automate first.</h3></div><button type="button" className="primary-action" onClick={() => navigate('contact')}>Book a free call</button></div></div>;
}

function CredentialsView({ onCertificate }: { onCertificate: (certificate: (typeof certificates)[number], opener: HTMLButtonElement) => void }) {
  return <div className="view-shell credentials-view"><PageHeading eyebrow="CREDENTIALS" title="Trained on all four platforms I build with." text="Course certificates in n8n, GoHighLevel, Make and Zapier, plus prompt engineering." /><div className="credentials-grid">{certificates.map(certificate => <button className="credential-card" type="button" data-platform={certificate.platform} aria-haspopup="dialog" key={certificate.title} onClick={event => onCertificate(certificate, event.currentTarget)}><div className="credential-image"><img src={certificate.image} alt={`${certificate.title} certificate`} loading="lazy" /></div><div><span>{certificate.platform}</span><h3>{certificate.title}</h3><small>View certificate <ExternalLink /></small></div></button>)}</div></div>;
}

function AboutView({ navigate }: { navigate: (view: View) => void }) {
  const skills = ['Workflow mapping', 'CRM integration', 'API integration', 'Webhooks', 'Data mapping', 'Conditional routing', 'Error handling', 'Workflow testing', 'Human handoffs', 'Documentation'];
  const steps = [
    { title: 'Map the whole process first.', text: 'We agree on what starts it, what it should produce and what can go wrong, so I automate the real bottleneck, not just the obvious step.' },
    { title: 'Test the messy cases.', text: 'Blank fields, wrong numbers, repeat requests, people who say “stop”. I test them before you rely on it, so it doesn’t break on its first busy day.' },
    { title: 'Keep you in charge.', text: 'When a decision matters, the workflow asks your team instead of guessing, so nothing important happens without you.' },
    { title: 'Hand it over in plain English.', text: 'I walk your team through how it works, so everyone knows what it does and what to check if something looks wrong.' },
  ];
  return <div className="view-shell about-view"><PageHeading eyebrow="ABOUT" title="Automation built around how your business works." text="I’m Chester Wapanio, an AI Automation Specialist in Bohol, Philippines. My automations answer inquiries, follow up with leads and catch costly mistakes, so your team spends its time on the work only people can do." /><section className="about-panel"><div className="about-copy"><h3>How I work</h3><ol className="about-steps">{steps.map(step => <li key={step.title}><strong>{step.title}</strong> {step.text}</li>)}</ol><p className="about-closing">On my last contract, I built and tested 50+ business workflows across Zapier, Make and n8n.</p></div><div className="about-profile-card"><img src={profile} alt="Chester Wapanio" /><strong>Chester Wapanio</strong><span>AI Automation Specialist</span><small><MapPin /> Bohol, Philippines · GMT+8</small><button className="primary-action" type="button" onClick={() => navigate('contact')}>Book a free call</button></div></section><section className="skills-panel"><span className="card-kicker">AUTOMATION CAPABILITIES</span><h3>The skills behind every build.</h3><div>{skills.map(skill => <span key={skill}>{skill}</span>)}</div></section></div>;
}

function ContactView() {
  return (
    <div className="view-shell contact-view">
      <PageHeading
        eyebrow="BOOK A CALL"
        title="Find your first automation in 30 minutes."
        text="Pick any time below. Here’s how the 30 minutes go."
      />
      <div className="booking-layout">
        <aside className="booking-panel" aria-labelledby="booking-panel-title">
          <ul className="booking-facts">
            <li><Clock aria-hidden="true" />30 minutes</li>
            <li><Check aria-hidden="true" />Free call</li>
            <li><Globe aria-hidden="true" />Times show in your time zone</li>
          </ul>
          <h3 id="booking-panel-title">On the call</h3>
          <ol className="booking-steps">
            <li><strong>Tell me what’s eating your week.</strong> Which tasks repeat, and where the hours go.</li>
            <li><strong>We pick one process to automate first.</strong> The one worth the most time, not just the obvious one.</li>
            <li><strong>You leave with a plan.</strong> Use it whether or not we work together.</li>
          </ol>
          <a className="booking-link" href={bookingUrl} target="_blank" rel="noreferrer">
            Open in Calendly <ExternalLink size={15} />
          </a>
        </aside>
        <iframe
          className="booking-calendar"
          src={bookingEmbedUrl}
          title="Book a 30-minute call with Chester Wapanio"
        />
      </div>
    </div>
  );
}

function EmailDialog({ open, onOpenChange, onCloseAutoFocus }: { open: boolean; onOpenChange: (open: boolean) => void; onCloseAutoFocus: (event: Event) => void }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) setCopied(false);
  }, [open]);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(emailAddress);
    setCopied(true);
  };

  return <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="email-dialog" onCloseAutoFocus={onCloseAutoFocus}>
      <DialogTitle>Choose how to email me</DialogTitle>
      <DialogDescription>Open a web email service or copy the address to use anywhere.</DialogDescription>
      <div className="email-address"><Mail size={18} /><span>{emailAddress}</span></div>
      <div className="email-options">
        <a href={gmailUrl} target="_blank" rel="noreferrer"><span>Open in Gmail</span><ExternalLink size={16} /></a>
        <a href={outlookUrl} target="_blank" rel="noreferrer"><span>Open in Outlook</span><ExternalLink size={16} /></a>
        <button type="button" onClick={copyEmail}>{copied ? <><Check size={17} /> Email copied</> : <><Copy size={17} /> Copy email address</>}</button>
      </div>
    </DialogContent>
  </Dialog>;
}
