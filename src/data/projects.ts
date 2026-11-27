import lead from '@/assets/workflows/lead-reactivation.png';
import errors from '@/assets/workflows/error-alerts.png';
import northline from '@/assets/workflows/northline-process.png';
import clearnest from '@/assets/workflows/clearnest-booking.png';
import make1 from '@/assets/workflows/make-1.png';
import make2 from '@/assets/workflows/make-2.png';
import make3 from '@/assets/workflows/make-3.png';
import make4 from '@/assets/workflows/make-4.png';
import zapier1 from '@/assets/workflows/zapier-1.png';
import zapier2 from '@/assets/workflows/zapier-2.png';
import zapier3 from '@/assets/workflows/zapier-3.png';
import zapier4 from '@/assets/workflows/zapier-4.png';
import n8n1 from '@/assets/workflows/n8n-1.png';
import n8n2 from '@/assets/workflows/n8n-2.png';
import ghl1 from '@/assets/workflows/ghl-1.png';
import ghl2 from '@/assets/workflows/ghl-2.png';
import ghl3 from '@/assets/workflows/ghl-3.png';
import ghl4 from '@/assets/workflows/ghl-4.png';
import ghl5 from '@/assets/workflows/ghl-5.png';
import ghl6 from '@/assets/workflows/ghl-6.png';
import ghl7 from '@/assets/workflows/ghl-7.png';
import ghl8 from '@/assets/workflows/ghl-8.png';
export type Platform='n8n'|'Make'|'Zapier'|'GoHighLevel';
export type Project = {
  title: string;
  platform: Platform;
  image: string;
  description?: string;
  problem?: string;
  solution?: string;
  steps?: string[];
  tags?: string[];
  errorImage?: string;
  caseStudy?: 'northline' | 'clearnest' | 'lead-reactivation' | 'invoice-review';
  loomId?: string;
} & ({ featured: true; outcome: string } | { featured?: false; outcome?: never });
export const invoiceReview: Project = {
  title: 'Supplier Invoice Review',
  platform: 'n8n',
  image: '/invoice-review.svg',
  featured: true,
  caseStudy: 'invoice-review',
  loomId: '137b6b3ef4be40d995aa2b9b92260d09',
  description: 'Before a bill goes for payment, the bookkeeper can see how the supplier’s invoice compares with the amounts and items in Zoho Books.',
  outcome: 'You can catch a possible overpayment before you approve a bill. Your bookkeeper can go straight to the charges that need checking, without comparing every invoice line by line.',
  tags: ['$180 difference flagged', 'Matching bill confirmed', 'Clear review notes'],
};
export const projects:Project[]=[
{
  title: 'ClearNest — AI Receptionist',
  platform: 'n8n',
  image: clearnest,
  featured: true,
  caseStudy: 'clearnest',
  description: 'When the cleaning business owner is out on a job, Alex answers inquiries. Callers can choose a time to hear back or leave a message.',
  outcome: 'A new lead can book a callback during the first call. The owner gets the appointment on their calendar and an email with the caller’s number and the details of the cleaning request.',
  problem: 'The owner is often cleaning when a new customer calls about a job.',
  solution: 'Alex offers available callback times, confirms the caller’s choice and sends the owner the details.',
  tags: ['Vapi', 'Google Calendar', 'Google Sheets', 'Gmail'],
},
{
  title: 'AI-Powered Lead Reactivation',
  platform: 'n8n',
  image: lead,
  errorImage: errors,
  featured: true,
  caseStudy: 'lead-reactivation',
  loomId: 'c620d97b4692454b8fe22b198871718b',
  description: 'A personal check-in goes to eligible leads after more than 30 days without activity, giving people who put an inquiry on hold an easy way to reconnect.',
  outcome: 'Your sales team can see in the CRM which past leads have shown interest again, without sorting through every email. At handoff, the team gets the lead’s latest reply and a link to their record, so a salesperson can pick up where the conversation left off.',
  problem: 'A prospect asks about a service, puts it on hold, and slips off the team’s follow-up list.',
  solution: 'Send a personal check-in, update the contact’s status from their reply, and keep the conversation together in Gmail.',
  steps: ['Find eligible contacts in HubSpot.', 'Send and log a check-in.', 'Route the reply and update the contact’s status.', 'Alert the team when a conversation needs a person.'],
  tags: ['HubSpot', 'Cohere AI', 'Gmail', 'Slack'],
},
invoiceReview,
{
  title: 'Northline — Booking Automation',
  platform: 'n8n',
  image: northline,
  featured: true,
  caseStudy: 'northline',
  description: 'When sales wins a booking, the planner gets an event record with the client, contact and venue already linked. The team can start planning without copying the booking by hand.',
  outcome: 'When the guest count changed from 65 to 66, staff approved the update on the same event. The rest of their plan stayed in place.',
  problem: 'The planning team has to recreate bookings from sales and keep track of later changes.',
  solution: 'The workflow prepares the event, flags missing details and lets staff approve changes in Slack.',
  tags: ['Pipedrive', 'n8n', 'Airtable', 'Slack', 'Postgres / Supabase'],
},
{title:'Webhook Data Pipeline',platform:'Make',image:make1,description:'Capture incoming data, process it, and route it to Google Sheets and email.',problem:'Information arrives in different formats and needs manual copying between tools.',solution:'A webhook starts a connected pipeline with Google Sheets, HTTP requests, JSON parsing, conditional routes, and Gmail.',steps:['Receive incoming information through a custom webhook.','Record data in Google Sheets and branch the workflow.','Process HTTP responses with JSON and text parsing.','Route processed information to Google Sheets or Gmail.'],tags:['Webhooks','Google Sheets','HTTP','Gmail']},
{title:'AI Content Repurposing',platform:'Zapier',image:zapier2,description:'Give source content a second life with AI-assisted drafting and social publishing.',problem:'Reworking source content for multiple channels takes repetitive effort.',solution:'A Google Drive trigger starts a workflow with AI transcription and content generation, then branches into social publishing steps.',steps:['Pick up a source file from Google Drive and filter it.','Generate a transcription and content drafts with AI by Zapier.','Loop over the generated items and split them into paths.','Send the resulting posts to Facebook Pages and LinkedIn.'],tags:['Google Drive','AI by Zapier','LinkedIn']},
{title:'Gmail AI Processing',platform:'Make',image:make2},
{title:'Asana-Xero Integration',platform:'Make',image:make3},
{title:'Gmail AI Multi-Routing',platform:'Make',image:make4},
{title:'Lead Capture & Routing',platform:'Zapier',image:zapier1},
{title:'Asana CRM Automation',platform:'Zapier',image:zapier3},
{title:'Lead Enrichment Pipeline',platform:'Zapier',image:zapier4},
{title:'Workflow Example 1',platform:'n8n',image:n8n1},
{title:'Workflow Example 2',platform:'n8n',image:n8n2},
{title:'AI-Powered Lead Nurturing',platform:'GoHighLevel',image:ghl1},
{title:'AI Lead Processing',platform:'GoHighLevel',image:ghl2},
{title:'Stale Lead Cleanup',platform:'GoHighLevel',image:ghl3},
{title:'Smart Lead Engagement',platform:'GoHighLevel',image:ghl4},
{title:'Appointment Confirmation',platform:'GoHighLevel',image:ghl5},
{title:'No-Show Follow Up',platform:'GoHighLevel',image:ghl6},
{title:'Review Request Automation',platform:'GoHighLevel',image:ghl7},
{title:'Email Nurture Sequence',platform:'GoHighLevel',image:ghl8},
];
