import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { Project } from '@/data/projects';
import { followInternalLink } from '@/lib/navigation';
import NorthlineCaseStudy from './NorthlineCaseStudy';
import ClearNestCaseStudy from './ClearNestCaseStudy';
import LeadReactivationCaseStudy from './LeadReactivationCaseStudy';
import './project-page.css';

const featuredContactQuestions = {
  clearnest: 'Who answers new inquiries while you’re on a job?',
  'lead-reactivation': 'Which past inquiries would you like to revisit?',
  'invoice-review': 'Which invoice checks take up your team’s time?',
  northline: 'What does your team re-enter after a booking is won?',
};

export default function ProjectPage({ project, onBack, onDiscuss }: { project: Project; onBack: () => void; onDiscuss: () => void }) {
  return <article className="view-shell project-page">
    <a className="project-back" href="/projects/" onClick={event => followInternalLink(event, onBack)}><ArrowLeft size={18} /> All projects</a>
    <header className="project-page-heading">
      <span className="card-kicker">{project.caseStudy === 'clearnest' ? 'Vapi + n8n' : project.platform} · Portfolio case study</span>
      <h1>{project.title}</h1>
      <p>{project.featured ? project.description : 'An independent workflow demonstration built with sample data.'}</p>
    </header>
    {project.caseStudy === 'invoice-review' ? <div className="project-page-content">
      <p className="project-page-intro">When a supplier invoice lands in OneDrive, the workflow checks its dates, items and totals against the bill in Zoho Books. Your bookkeeper can open a single list in Google Sheets to see what needs attention, then use the details tab to compare the figures.</p>
      <section className="project-page-summary" aria-label="Invoice review results">
        <div><h2>$180 difference flagged</h2><p>The supplier invoiced $1,200 for three items. Zoho showed $1,020 on a single line. The review sheet flagged the $180 difference and showed which items to check before payment.</p></div>
        <div><h2>$1,450 invoice matched</h2><p>On the next invoice, all three items and the $1,450 total matched the Zoho bill. Both results appeared in the same list, so the bookkeeper could go straight to the discrepancy.</p></div>
      </section>
      <section className="project-page-diagram">
        <h2>Watch the invoice check</h2>
        <iframe src={`https://www.loom.com/embed/${project.loomId}?hideEmbedTopBar=true`} title="Supplier Invoice Review walkthrough" loading="lazy" style={{ width: '100%', aspectRatio: '16 / 9', border: 0 }} allow="fullscreen; picture-in-picture" allowFullScreen />
        <a href={`https://www.loom.com/share/${project.loomId}`} target="_blank" rel="noreferrer"><span>Open in Loom <ArrowUpRight size={18} /></span></a>
      </section>
    </div> : project.caseStudy === 'clearnest' ? <ClearNestCaseStudy /> : project.caseStudy === 'northline' ? <NorthlineCaseStudy /> : project.caseStudy === 'lead-reactivation' ? <LeadReactivationCaseStudy project={project} /> : <div className="project-page-content">
      {project.description && <p className="project-page-intro">{project.description}</p>}
      {project.tags && <ul className="project-page-tools" aria-label="Tools used">{[project.platform, ...project.tags].map(tag => <li key={tag}>{tag}</li>)}</ul>}
      {(project.problem || project.solution) && <section className="project-page-summary" aria-label="Project overview">
        {project.problem && <div><h2>The business problem</h2><p>{project.problem}</p></div>}
        {project.solution && <div><h2>What I built</h2><p>{project.solution}</p></div>}
      </section>}
      <section className="project-page-diagram"><h2>The workflow</h2><p>Explore the connections and steps in the original workflow diagram.</p><a href={project.image} target="_blank" rel="noreferrer"><img src={project.image} alt={`${project.title} — complete workflow diagram`} /><span>Open full-resolution diagram <ArrowUpRight size={18} /></span></a></section>
      {project.steps && <section className="project-page-steps"><h2>How it works</h2><ol>{project.steps.map(step => <li key={step}><CheckCircle2 size={20} /><span>{step}</span></li>)}</ol></section>}
      {project.errorImage && <section className="project-page-diagram"><h2>Error monitoring and human review</h2><p>The portfolio design includes status checks, opt-out filtering, a handoff after two AI replies, and a separate Slack error-alert workflow. These describe the intended safeguards; production performance and complete enforcement have not been independently verified.</p><a href={project.errorImage} target="_blank" rel="noreferrer"><img src={project.errorImage} alt="Separate n8n error workflow connected to a Slack notification" loading="lazy" /><span>Open error workflow <ArrowUpRight size={18} /></span></a></section>}
      <aside className="project-page-scope"><h2>Project scope</h2><p>This is a personal demonstration using sample data. No client information is included, and no measured client revenue, conversion improvement, or time savings are claimed.</p></aside>
    </div>}
    <footer className="project-page-contact"><div>{!project.caseStudy && <span className="card-kicker">PROJECTS · COLLABORATIONS · ROLES</span>}<h2>{project.caseStudy ? featuredContactQuestions[project.caseStudy] : 'Let’s talk about your next step.'}</h2></div><a className="primary-action" href="/contact/" onClick={event => followInternalLink(event, onDiscuss)}>Let’s talk <ArrowUpRight size={18} /></a></footer>
  </article>;
}
