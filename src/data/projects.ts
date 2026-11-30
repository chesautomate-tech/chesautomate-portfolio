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
  description: 'A $180 mismatch, caught before anyone approved the bill.',
  outcome: 'Catch possible overpayments before you pay. Your bookkeeper goes straight to the charges that don’t match instead of checking every line.',
  tags: ['$180 difference flagged', 'Matching bill confirmed', 'Clear review notes'],
};
export const projects:Project[]=[
{
  title: 'ClearNest — AI Receptionist',
  platform: 'n8n',
  image: clearnest,
  featured: true,
  caseStudy: 'clearnest',
  description: 'The owner was out cleaning. Alex, an AI voice receptionist, still booked the callback.',
  outcome: 'New callers get a callback time before they hang up. You get the time on your calendar and an email with their number and request.',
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
  description: 'Leads who went quiet get a personal check-in. The ones interested again get flagged for your team.',
  outcome: 'Your team sees in your CRM who’s interested again and gets the latest reply, so a salesperson can pick up the conversation where it stopped.',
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
  description: 'Deal won. Event ready. Nobody retyped a thing.',
  outcome: 'Planning starts as soon as sales closes the deal. Later changes wait for staff approval, so nobody’s plan gets overwritten.',
  problem: 'The planning team has to recreate bookings from sales and keep track of later changes.',
  solution: 'The workflow prepares the event, flags missing details and lets staff approve changes in Slack.',
  tags: ['Pipedrive', 'n8n', 'Airtable', 'Slack', 'Postgres / Supabase'],
},
// Library workflows (November 30): outcome first, only what each diagram shows. Drafts and reasoning:
// artifacts/portfolio/2026-11-30-workflow-explanations.md in the Ch3ster-2 folder.
{
  title: 'Webhook Data Pipeline',
  platform: 'Make',
  image: make1,
  description: 'Every new submission is logged instantly, combined with details from another app and sent on as a clean email. No copying and pasting.',
  problem: 'Data from forms and apps arrives messy, so someone copies it into a spreadsheet, looks up the missing details and rewrites it before anyone can use it.',
  solution: 'The workflow logs each submission in Google Sheets, fetches extra details through an API and tidies the result. It always emails a clean summary, and also saves the result to a second sheet when it meets a set rule.',
  steps: ['Catch each new submission through a webhook and log it in Google Sheets.', 'Fetch extra details from another app through an API request.', 'Pull out the useful fields and clean up the text.', 'Email a clean summary, and save it to a second sheet when it meets a set rule.'],
  tags: ['Webhooks', 'Google Sheets', 'HTTP API', 'Gmail'],
},
{
  title: 'AI Content Repurposing',
  platform: 'Zapier',
  image: zapier2,
  description: 'Drop a recording into Google Drive and AI turns it into posts for your Facebook Page and LinkedIn, then publishes them for you.',
  problem: 'Turning one recording into posts for every channel takes hours of rewriting, so good content often never gets shared.',
  solution: 'When a new file lands in Google Drive, the workflow has AI transcribe it and write a set of posts from the transcript. It then goes through the posts one by one and publishes each to a Facebook Page and LinkedIn, using two paths with their own rules.',
  steps: ['Pick up new files in Google Drive and skip any that don’t pass the filter.', 'Have AI transcribe the file and write posts from the transcript.', 'Go through the posts one by one and send each down the path that matches its rules.', 'Publish each post to a Facebook Page and LinkedIn.'],
  tags: ['Google Drive', 'AI by Zapier', 'Facebook Pages', 'LinkedIn'],
},
{
  title: 'Gmail AI Processing',
  platform: 'Make',
  image: make4, // The Gmail-triggered diagram; it was swapped with Gmail AI Multi-Routing before November 30.
  description: 'Email attachments get read for you. AI pulls out the key details, logs them in a sheet and sends you one summary email.',
  problem: 'Important files arrive as email attachments, and someone has to open each one, note the key details and file them before anyone can act.',
  solution: 'When an email arrives, the workflow sends each attachment to Google Gemini, which reads it and writes up the key details. It creates a Google Drive folder, logs the details in Google Sheets and sends one email that sums up everything it found.',
  steps: ['Watch Gmail for new emails and collect their attachments.', 'Have Google Gemini read each attachment and write up the key details.', 'Create a Google Drive folder and log the details in Google Sheets.', 'Combine the results into one summary email.'],
  tags: ['Gmail', 'Google Gemini', 'Google Drive', 'Google Sheets'],
},
{
  title: 'Asana-Xero Integration',
  platform: 'Make',
  image: make3,
  description: 'When a job is marked done in Asana, the matching Xero details are attached to the task automatically. Nobody has to dig through Xero.',
  problem: 'When work is finished in Asana, the billing details live in Xero, so someone has to look them up and share them with the team by hand.',
  solution: 'When a task is completed in Asana, the workflow calls Xero through its API. It lists each item Xero returns in Google Sheets, combines them into one file, attaches the file to the finished task and clears the sheet for the next run.',
  steps: ['Watch Asana for tasks marked complete.', 'Call Xero through its API for the matching details.', 'List each item in Google Sheets, then combine them into one file.', 'Attach the file to the Asana task and clear the sheet for next time.'],
  tags: ['Asana', 'Xero API', 'Google Sheets'],
},
{
  title: 'Gmail AI Multi-Routing',
  platform: 'Make',
  image: make2, // The diagram with two routers; it was swapped with Gmail AI Processing before November 30.
  description: 'Files dropped into a Drive folder are read by AI, then saved, logged and emailed to the right person automatically.',
  problem: 'Different kinds of files need different handling, so someone has to sort each one, write it up and send it to the right person.',
  solution: 'When files land in a Google Drive folder, the workflow sends each one down the path that matches its rule. On each path Google Gemini writes a response, which is saved to Drive, logged in Google Sheets and emailed. The second path also chooses between two recipients.',
  steps: ['Watch a Google Drive folder and take each new file one at a time.', 'Send each file down the path that matches its rule.', 'Have Google Gemini write a response, then save it to Drive and log it in Google Sheets.', 'Email the result, choosing between two recipients on the second path.'],
  tags: ['Google Drive', 'Google Gemini', 'Google Sheets', 'Gmail'],
},
{
  title: 'Lead Capture & Routing',
  platform: 'Zapier',
  image: zapier1,
  description: 'Every form lead is saved to a sheet and your team hears about it right away in Slack or by email, so no lead sits unseen.',
  problem: 'Leads from a website form land where nobody is watching, so some wait hours before anyone follows up.',
  solution: 'When someone fills in the Youform form, the workflow saves the lead to Google Sheets and alerts the team straight away, with a Slack message, an email or both, depending on each alert’s rules.',
  steps: ['Catch each new lead from a Youform form.', 'Save the lead’s details in Google Sheets.', 'Check the lead against each alert’s rules.', 'Alert the team in Slack, by email, or both.'],
  tags: ['Youform', 'Google Sheets', 'Slack', 'Gmail'],
},
{
  title: 'Asana CRM Automation',
  platform: 'Zapier',
  image: zapier3,
  description: 'Move a client to a new stage in Asana and the right next step happens on its own, from setting up their project folder to sending the stage’s email.',
  problem: 'When Asana is your client pipeline, every stage change means another manual task, such as a follow-up, a quote email or a project folder, and some get forgotten.',
  solution: 'When a client task changes stage in Asana, the workflow takes that stage’s action. Ready to start creates a Google Drive folder and an Asana subtask. No response, quoted and approved each send their own email. Paid and closed sends an email, then a second one matched to the service the client bought.',
  steps: ['Watch Asana for updates to client tasks.', 'Match the update to its stage: ready to start, no response, quoted, approved, or paid and closed.', 'For ready to start, create a Google Drive folder and an Asana subtask.', 'For every other stage, send that stage’s email, plus a service-specific email once the client has paid.'],
  tags: ['Asana', 'Google Drive', 'Gmail'],
},
{
  title: 'Lead Enrichment Pipeline',
  platform: 'Zapier',
  image: zapier4,
  description: 'Each new lead is researched automatically. Top leads get a Slack alert and a personal AI-written email; the rest are flagged by email.',
  problem: 'Researching every new lead takes time, so the best ones wait in line with the rest and go cold before anyone replies.',
  solution: 'When a lead comes in, the workflow tidies the details and looks the person up in Apollo. High-priority leads are saved to Google Sheets, announced in Slack and sent a personal email that AI drafts for them. Low-priority leads trigger an email notification instead.',
  steps: ['Catch each new lead through a webhook and tidy the details.', 'Look the lead up in Apollo for more about the person and company.', 'Sort the lead as high or low priority.', 'For high priority, save to Google Sheets, alert the team in Slack and send an AI-drafted email; for low priority, send an email notification.'],
  tags: ['Webhooks', 'Apollo', 'AI by Zapier', 'Google Sheets', 'Slack', 'Gmail'],
},
{
  title: 'AI Short-Video Creator',
  platform: 'n8n',
  image: n8n1,
  description: 'A fresh AI-made ASMR short goes up on YouTube on schedule. Gemini writes the idea, Google’s Vertex AI creates the video and the workflow uploads it.',
  problem: 'Posting short videos regularly means coming up with ideas, producing and uploading every single time, so channels go quiet.',
  solution: 'On a schedule, Google Gemini writes a short-video idea and prompt in a fixed format. The workflow signs in to Google Cloud, asks Vertex AI to generate the video, checks back until it’s ready and uploads the finished clip to YouTube.',
  steps: ['Start on a schedule.', 'Have Google Gemini write the video idea and prompt in a fixed format.', 'Ask Google’s Vertex AI to generate the video and check back until it’s ready.', 'Turn the result into a video file and upload it to YouTube.'],
  tags: ['Google Gemini', 'Vertex AI', 'YouTube'],
},
{
  title: 'Voice Agent Booking Tools',
  platform: 'n8n',
  image: n8n2,
  description: 'Your AI phone agent can check open times, book, move and cancel appointments by itself, and every booking and call is logged in Airtable.',
  problem: 'An AI receptionist is only useful if it can manage the calendar itself, not just take messages for someone to handle later.',
  solution: 'Five n8n tools let a Vapi voice agent check Google Calendar for open times, book, reschedule and cancel appointments during the call, and record each booking and call result in Airtable. When a caller leaves out a detail, the tool sends back a clear error instead of booking the wrong thing.',
  steps: ['The voice agent calls a tool during the conversation: check times, book, reschedule, cancel or log the call.', 'Check that the caller gave every detail the tool needs, and send a clear error back if not.', 'Read or change Google Calendar: find open slots, or create, move or delete the event.', 'Confirm back to the agent and record the booking or call result in Airtable.'],
  tags: ['Vapi', 'Google Calendar', 'Airtable', 'Webhooks'],
},
{
  title: 'AI-Powered Lead Nurturing',
  platform: 'GoHighLevel',
  image: ghl1,
  description: 'New sign-ups get course access and a text matched to their level. When they reply, AI answers personally and updates their record.',
  problem: 'New sign-ups need different guidance depending on their experience, and replying personally to every text doesn’t scale.',
  solution: 'When someone fills in a website or Facebook lead form, the workflow gives them access to the course and checks their subscriber count. Beginners and advanced leads each get their own text. If they reply within an hour, GPT writes a personal answer, saves it to their contact record and texts it back. Everyone ends up tagged as onboarded.',
  steps: ['Start when a website or Facebook lead form is submitted.', 'Give course access and sort the lead as beginner or advanced by subscriber count.', 'Send a text matched to their level and wait an hour for a reply.', 'If they reply, GPT writes a personal answer that is saved and texted back; either way, tag them as onboarded.'],
  tags: ['Facebook Lead Ads', 'OpenAI GPT', 'SMS', 'Courses'],
},
{
  title: 'AI Lead Processing',
  platform: 'GoHighLevel',
  image: ghl2,
  description: 'Every new lead is followed up right away. AI turns their form answers into a note on their record, then they get an email and a text.',
  problem: 'New leads often wait for a reply while someone reads their form answers and decides what to say.',
  solution: 'When someone fills in a website or Facebook lead form, GPT reads their answers and the result is saved to their contact record. The workflow then follows up by email and by text.',
  steps: ['Start when a website or Facebook lead form is submitted.', 'Have GPT read the lead’s answers.', 'Save GPT’s response to the lead’s contact record.', 'Follow up with an email and a text.'],
  tags: ['Facebook Lead Ads', 'OpenAI GPT', 'Email', 'SMS'],
},
{
  title: 'Stale Lead Cleanup',
  platform: 'GoHighLevel',
  image: ghl3,
  description: 'Deals that sit in the same stage for 7 days are marked abandoned automatically, so your pipeline shows only the leads worth chasing.',
  problem: 'Old leads pile up in the pipeline, which makes it hard to see which deals are real and which went quiet long ago.',
  solution: 'When an opportunity stays in the New Lead, Hot Lead or Booked stage for seven days, the workflow marks it as abandoned. The pipeline stays current without anyone cleaning it by hand.',
  steps: ['Watch the New Lead, Hot Lead and Booked stages.', 'Spot any opportunity that has stayed in one of them for seven days.', 'Mark that opportunity as abandoned.'],
  tags: ['Pipelines', 'Opportunities'],
},
{
  title: 'Smart Lead Engagement',
  platform: 'GoHighLevel',
  image: ghl4,
  description: 'New leads hear from you right away. Interested replies get a booking link, and quiet leads get a call, a voicemail and a text the next day.',
  problem: 'Leads go cold fast when nobody answers, and following up by hand means chasing every one with texts, calls and emails.',
  solution: 'When someone claims the offer or fills in a Facebook lead form, the workflow adds them to the pipeline and to a long-term nurture sequence, then sends a conversational email and text. If they reply, they move to Hot Lead: a positive reply gets a booking link and a negative one gets a short survey. If they don’t reply, the workflow starts a call, leaves a voicemail and texts the next day to ask if they have questions.',
  steps: ['Add each new lead to the pipeline and a long-term nurture sequence.', 'Send a conversational email and text, then wait briefly for a reply.', 'If they reply, move them to Hot Lead and send a booking link or a short survey, depending on the reply.', 'If they don’t, start a call, leave a voicemail and send a text the next day.'],
  tags: ['Facebook Lead Ads', 'Pipelines', 'Email', 'SMS', 'Voicemail'],
},
{
  title: 'Appointment Confirmation',
  platform: 'GoHighLevel',
  image: ghl5,
  description: 'Booked clients get a confirmation right away, then reminders a day and an hour before, to cut down on no-shows.',
  problem: 'Clients forget appointments, and every no-show is a lost slot your team could have filled.',
  solution: 'When an appointment is confirmed, the workflow stops the new-lead follow-ups, moves the deal to the Booking stage and emails a confirmation. It sends a reminder email 24 hours before, then a reminder email and a text one hour before.',
  steps: ['Start when an appointment is confirmed.', 'Stop the new-lead follow-ups and move the deal to the Booking stage.', 'Email a confirmation right away.', 'Send a reminder email a day before, then an email and a text an hour before.'],
  tags: ['Calendars', 'Pipelines', 'Email', 'SMS'],
},
{
  title: 'No-Show Follow Up',
  platform: 'GoHighLevel',
  image: ghl6,
  description: 'Missed appointments get a second chance: a rebooking link by email and text, then a friendly nudge the next day.',
  problem: 'When a client misses an appointment and nobody follows up quickly, the booking is often lost for good.',
  solution: 'When an appointment is marked as a no-show, the workflow emails a link to reschedule and sends a text. A day later, a second text follows up.',
  steps: ['Start when an appointment is marked as a no-show.', 'Email a link to reschedule and send a text.', 'Wait a day, then send a follow-up text.'],
  tags: ['Calendars', 'Email', 'SMS'],
},
{
  title: 'Review Request Automation',
  platform: 'GoHighLevel',
  image: ghl7,
  description: 'Every won deal triggers a review request by email and text, and your team gets a nudge three days later.',
  problem: 'Happy clients rarely leave reviews unless someone asks at the right moment, and asking by hand is easy to forget.',
  solution: 'When a deal is marked as won, the workflow stops other automated follow-ups for that contact and sends a review request by email and by text. Three days later, it notifies the team so someone can follow up.',
  steps: ['Start when a deal is marked as won.', 'Stop other automated follow-ups for that contact.', 'Send a review request by email and by text.', 'Three days later, notify the team.'],
  tags: ['Pipelines', 'Review requests', 'Email', 'SMS'],
},
{
  title: 'Email Nurture Sequence',
  platform: 'GoHighLevel',
  image: ghl8,
  description: 'Leads who aren’t ready to buy get a nurture email every week, so you stay on their mind until they are.',
  problem: 'Most leads aren’t ready to buy on day one, and without regular contact they forget you by the time they are.',
  solution: 'A long-term sequence that sends a new nurture email every seven days. It has no trigger of its own, so other workflows add leads to it.',
  steps: ['Leads are added by other workflows when they come in.', 'Wait seven days, then send the next nurture email.', 'Repeat through the series, one email a week.'],
  tags: ['Email', 'Workflows'],
},
];
