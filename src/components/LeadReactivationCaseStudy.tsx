import { ArrowUpRight, ChevronDown, Mail, MessageSquare, Users } from 'lucide-react';
import type { Project } from '@/data/projects';
import './lead-reactivation.css';

const benefits = [
  { icon: Mail, title: 'A first follow-up, already sent', text: 'The team can see when someone was contacted and read the check-in on their HubSpot record.' },
  { icon: MessageSquare, title: 'Interest the team can act on', text: 'An interested reply marks the lead as Qualified. A question gets a response in the same Gmail thread, and a decline updates the lead’s status.' },
  { icon: Users, title: 'A person picks up the next reply', text: 'If the lead writes back after two automated replies, staff get the latest message and a link to the contact so they can take over.' },
];

export default function LeadReactivationCaseStudy({ project }: { project: Project }) {
  return <div className="lead-case">
    <section className="lead-intro" aria-labelledby="lead-outcome">
      <h2 id="lead-outcome">“We’re ready to move forward now.”</h2>
      <p>Daniel Reyes had put his inquiry on hold the month before. When the company checked back in, he replied that he was ready to move forward. HubSpot shows his status as Qualified. In Gmail, a salesperson can read Daniel’s reply and continue the conversation where he left off.</p>
      {project.loomId && <figure className="lead-walkthrough">
        <iframe src={`https://www.loom.com/embed/${project.loomId}?hideEmbedTopBar=true`} title="Lead reactivation walkthrough with Daniel Reyes" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        <figcaption>Recorded demonstration · 4 min <a href={`https://www.loom.com/share/${project.loomId}`} target="_blank" rel="noreferrer">Open in Loom <ArrowUpRight size={15} aria-hidden="true" /></a></figcaption>
      </figure>}
    </section>
    <section className="lead-benefits" aria-label="How this helps the business">
      {benefits.map(({ icon: Icon, title, text }) => <article key={title}><Icon size={22} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}
    </section>

    <section className="lead-details" aria-labelledby="lead-details-title">
      <h2 id="lead-details-title">How the team handles follow-up</h2>
      <details>
        <summary><h3>From a quiet inquiry to a sales follow-up</h3><ChevronDown size={19} aria-hidden="true" /></summary>
        <div className="lead-detail-content">
          <ol className="lead-steps">
            <li>Look for contacts whose last activity was more than 30 days ago. Check their email, opt-out and reactivation status before sending.</li>
            <li>Send a personal check-in through Gmail and log the outgoing email on the contact’s HubSpot record.</li>
            <li>Read the reply in context. Record renewed interest, answer a question, acknowledge a decline or ask for clarification. A request to stop sets the opt-out.</li>
            <li>When a lead writes again after two automated replies, alert the team by email and Slack with the latest message and contact link.</li>
          </ol>
          <a className="lead-diagram" href={project.image} target="_blank" rel="noreferrer"><img src={project.image} alt="Lead follow-up workflow showing scheduled emails, incoming replies, contact updates and staff notifications" loading="lazy" /><span>Open the full workflow <ArrowUpRight size={17} aria-hidden="true" /></span></a>
        </div>
      </details>
      {project.errorImage && <details>
        <summary><h3>How staff find out if a run fails</h3><ChevronDown size={19} aria-hidden="true" /></summary>
        <div className="lead-detail-content">
          <p>A separate workflow is designed to alert staff in Slack if a run fails. The team can check which step stopped and decide whether a contact still needs a follow-up.</p>
          <a className="lead-diagram" href={project.errorImage} target="_blank" rel="noreferrer"><img src={project.errorImage} alt="Error notification workflow sending an n8n failure alert to Slack" loading="lazy" /><span>Open the alert workflow <ArrowUpRight size={17} aria-hidden="true" /></span></a>
        </div>
      </details>}
      <details>
        <summary><h3>Which tools make it work?</h3><ChevronDown size={19} aria-hidden="true" /></summary>
        <div className="lead-detail-content"><dl className="lead-tools">{[
          ['HubSpot', 'Keeps contact details and the latest follow-up status.'],
          ['Cohere AI', 'Drafts emails and helps understand replies.'],
          ['Gmail', 'Sends check-ins and receives customer replies.'],
          ['Slack', 'Brings handoffs and error alerts to the team.'],
          ['n8n', 'Connects the steps and moves information between tools.'],
        ].map(([name, purpose]) => <div key={name}><dt>{name}</dt><dd>{purpose}</dd></div>)}</dl></div>
      </details>
      <details>
        <summary><h3>What does this demo show?</h3><ChevronDown size={19} aria-hidden="true" /></summary>
        <div className="lead-detail-content"><p>The recording shows Daniel’s check-in in Gmail, his Email Sent status in HubSpot, and his exchange with the company in the original email thread. The staff alert at the end comes from a separate handoff run.</p></div>
      </details>
    </section>
  </div>;
}
