import * as Tabs from '@radix-ui/react-tabs';
import { ArrowUpRight, CalendarCheck2, Check, ChevronDown, ClipboardList, Mail, MessageSquare, Phone, ShieldCheck } from 'lucide-react';
import availability from '@/assets/workflows/clearnest-availability.png';
import booking from '@/assets/workflows/clearnest-booking.png';
import messages from '@/assets/workflows/clearnest-messages.png';
import './clearnest.css';

const loomId = 'c0b16a31fe1941b9b3383aaf30f06e1f';
const loomUrl = `https://www.loom.com/share/${loomId}`;

const flows = [
  {
    number: '01', title: 'Offer times the owner has free', image: availability,
    description: 'Alex checks the owner’s calendar and offers up to 3 available times for a 15-minute phone call.',
    benefit: 'The caller can choose a time on the first call, saving the owner a separate exchange just to schedule it.',
    alt: 'Availability workflow: receive the request, check the owner’s calendar and return available callback times.',
  },
  {
    number: '02', title: 'Book the callback after approval', image: booking,
    description: 'Alex reads back the request and waits for the caller’s approval. The workflow rechecks the time, books it and verifies the calendar entry before Alex confirms.',
    benefit: 'The caller can correct a number or change a time before booking. The owner gets the agreed details with the calendar event.',
    alt: 'Booking workflow: check the caller’s approval and chosen time, save the callback, confirm it and request an owner notification.',
  },
  {
    number: '03', title: 'Send the request to the owner', image: messages,
    description: 'The workflow saves the booking or message in a shared call log, checks that it was saved, then emails the owner the caller’s name, number and request.',
    benefit: 'The owner can return the call straight from the email. The team has a copy of the original request if the caller gets back in touch.',
    alt: 'Message workflow: save the request, check it was saved, email the owner and record the email result.',
  },
];

const outcomes = [
  {
    id: 'callback', label: 'A callback is booked',
    lead: 'A new lead asked about cleaning a two-bedroom home and chose a 9 a.m. callback.',
    items: [
      { icon: CalendarCheck2, title: 'A confirmed time', detail: 'The 9:00–9:15 a.m. callback appeared on the owner’s calendar.', value: 'The caller knows when to expect the call.' },
      { icon: ClipboardList, title: 'The cleaning request', detail: 'The call log includes the callback number and the request for a standard clean of a two-bedroom, one-bathroom home.', value: 'The owner can discuss the job without asking for the same details again.' },
      { icon: Mail, title: 'A briefing for the owner', detail: 'The workflow emailed the owner the booking and cleaning details.', value: 'The owner can prepare a few questions before calling.' },
    ],
  },
  {
    id: 'message', label: 'A caller leaves a message',
    lead: 'When a caller leaves a message, the owner gets an email with what they called about and the number to call back.',
    items: [
      { icon: MessageSquare, title: 'A checked callback number', detail: 'Alex reads the number back to the caller.', value: 'The caller can correct a wrong digit before hanging up.' },
      { icon: ClipboardList, title: 'A record for the team', detail: 'The shared call log keeps the message with the caller’s contact details.', value: 'A teammate can look up the original request if the caller gets in touch again.' },
      { icon: Mail, title: 'A message for the owner', detail: 'The email includes the reason for the call and the callback number.', value: 'The owner can follow up directly from the email.' },
    ],
  },
];

export default function ClearNestCaseStudy() {
  return <div className="clearnest-case">
    <section className="clearnest-intro" aria-labelledby="clearnest-outcome">
      <div className="clearnest-intro-copy">
        <span className="card-kicker">OUTCOME</span>
        <h2 id="clearnest-outcome">Callback booked.<br /><em>Details in the owner’s inbox.</em></h2>
        <p>When the owner can’t pick up, Alex agrees on a callback time or takes a message. The owner gets an email with the number and the cleaning request, ready to talk price and book the job.</p>
        <p className="clearnest-callback"><Phone size={18} aria-hidden="true" /><span>A <strong>callback</strong> is a phone call from the owner to discuss the cleaning job and price.</span></p>
      </div>
      <figure className="clearnest-video" aria-label="ClearNest video demonstration">
        <div className="clearnest-video-frame">
          <iframe src={`https://www.loom.com/embed/${loomId}?hideEmbedTopBar=true`} title="ClearNest AI receptionist demonstration by Chester Wapanio" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        </div>
        <figcaption><span>Recorded walkthrough · Sample customer details</span><a href={loomUrl} target="_blank" rel="noreferrer">Open in Loom <ArrowUpRight size={15} aria-hidden="true" /></a></figcaption>
      </figure>
    </section>

    <section className="clearnest-section" aria-labelledby="clearnest-results">
      <h2 id="clearnest-results">What the owner has after the call</h2>
      <p>See what happens when a caller books a callback or leaves a message.</p>
      <Tabs.Root defaultValue="callback" className="clearnest-outcomes">
        <Tabs.List className="clearnest-tabs" aria-label="Explore call outcomes">{outcomes.map(outcome => <Tabs.Trigger key={outcome.id} value={outcome.id}>{outcome.label}</Tabs.Trigger>)}</Tabs.List>
        {outcomes.map(outcome => <Tabs.Content value={outcome.id} key={outcome.id} className="clearnest-result-panel">
          <p>{outcome.lead}</p>
          <div className="clearnest-result-grid">{outcome.items.map(item => <article key={item.title}>
            <item.icon size={23} aria-hidden="true" /><h3>{item.title}</h3><p>{item.detail}</p><strong><Check size={15} aria-hidden="true" />{item.value}</strong>
          </article>)}</div>
        </Tabs.Content>)}
      </Tabs.Root>
    </section>

    <section className="clearnest-section" aria-labelledby="clearnest-workflows">
      <h2 id="clearnest-workflows">How Alex handles the follow-up</h2>
      <p>Open a step to see how the call becomes a calendar entry or a message for the owner.</p>
      <div className="clearnest-flow-list">{flows.map(flow => <details className="clearnest-flow" key={flow.number}>
        <summary><span className="clearnest-flow-number">{flow.number}</span><h3>{flow.title}</h3><ChevronDown size={19} aria-hidden="true" /></summary>
        <div className="clearnest-flow-content">
          <div className="clearnest-flow-copy"><div><h4>What happens</h4><p>{flow.description}</p></div><div><h4>Why it helps</h4><p>{flow.benefit}</p></div></div>
          <a className="clearnest-diagram" href={flow.image} target="_blank" rel="noreferrer"><img src={flow.image} alt={flow.alt} loading="lazy" /><span>Open full-size workflow {flow.number}<ArrowUpRight size={17} aria-hidden="true" /></span></a>
        </div>
      </details>)}</div>
    </section>

    <div className="clearnest-more">
    <details className="clearnest-extra"><summary><ShieldCheck size={20} aria-hidden="true" /><span>How was the result checked?</span><ChevronDown size={17} aria-hidden="true" /></summary><div><p>The booking appeared in Google Calendar, both requests appeared in the call log, and Gmail accepted the owner emails. In a separate call, the caller said “not yet.” Alex waited for their approval before sending the message.</p></div></details>
    <details className="clearnest-extra"><summary><ClipboardList size={20} aria-hidden="true" /><span>Which tools make it work?</span><ChevronDown size={17} aria-hidden="true" /></summary><div className="clearnest-tools">
      <dl>{[
        ['Vapi', 'Gives Alex a voice and handles the conversation.'],
        ['n8n', 'Moves the request between the connected tools.'],
        ['Google Calendar', 'Checks free times and holds booked callbacks.'],
        ['Google Sheets', 'Keeps bookings and messages in one call log.'],
        ['Gmail', 'Sends the owner the details for follow-up.'],
      ].map(([tool, purpose]) => <div key={tool}><dt>{tool}</dt><dd>{purpose}</dd></div>)}</dl>
    </div></details>
    <details className="clearnest-extra"><summary><Phone size={20} aria-hidden="true" /><span>What would change for a real launch?</span><ChevronDown size={17} aria-hidden="true" /></summary><div><p>Alex handled callbacks and messages in browser calls. The owner decides the cleaning date and price. Before a client launch, the remaining checks cover real phone calls, access controls and two people choosing the same time.</p></div></details>
    </div>
  </div>;
}
