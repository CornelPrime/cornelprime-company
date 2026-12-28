import type { ViewName } from '@/drawing/views';

export interface Service {
  slug: string;
  name: string;
  /** The part of the drawing this service looks after. */
  view: ViewName;
  /** What the drawing shows, for people who can't see it. */
  alt: string;
  line: string;
  summary: string;
  when: string[];
  get: [string, string][];
  tools: string;
  questions: [string, string][];
}

export const services: Service[] = [
  {
    slug: 'product-engineering',
    name: 'Web and mobile products',
    view: 'screens',
    alt: 'The top layer of the app: a balance page on a computer and a send-money page on a phone',
    line: 'From an idea to something people use.',
    summary: 'We design, build, test and release websites, web applications and mobile apps, and set up everything needed to keep releasing them.',
    when: ['You have an idea, a budget and no engineering team', 'Your customers still reach you by phone, paper or spreadsheet', 'You have a prototype that was never meant for real customers'],
    get: [
      ['A written scope', 'What we will build, what we won’t, and how we’ll both know it is finished.'],
      ['Working software every two weeks', 'You try it yourself, on your own phone or computer.'],
      ['Tests and a release pipeline', 'Changes are checked and put live the same way every time.'],
      ['A handover', 'Notes your next engineer can follow, whether or not that is us.'],
    ],
    tools: 'TypeScript, React, Next.js, Node.js, NestJS, PostgreSQL, React Native, Flutter',
    questions: [
      ['Can you work with a design we already have?', 'Yes. If you have none, we design it as part of the work.'],
      ['Do we need an app, or is a website enough?', 'Often a website is enough. We ask what your customers do and where they do it, then recommend the smaller thing that works.'],
    ],
  },
  {
    slug: 'backend-and-api-systems',
    name: 'Backends and APIs',
    view: 'services',
    alt: 'The second layer: sign-in, transfers, the ledger, messages and partners, joined by lines',
    line: 'The part customers never see, and always notice when it fails.',
    summary: 'We build the systems behind your product: the data, the rules, the sign-in, and the connections to payment providers, partners and everything else.',
    when: ['The product slows down as customers arrive', 'Records in two places no longer agree', 'Partners want to connect to you, and there is nothing to connect to'],
    get: [
      ['Documented services', 'Every API is described well enough for another team to use it without calling us.'],
      ['A data model that lasts', 'With a safe way to change it while people are using it.'],
      ['Sign-in and permissions', 'The right people see the right things, and attempts to go further are limited.'],
      ['Measured performance', 'We load-test it, so you know what it can carry before your customers find out.'],
    ],
    tools: 'Node.js, NestJS, Python, Django, Java, Spring Boot, PostgreSQL, Redis, RabbitMQ',
    questions: [
      ['Can you take over a system someone else built?', 'Yes. We start by reading it and writing down what we find, so you can decide what is worth changing.'],
      ['Will you rewrite everything?', 'Only when keeping it costs more than replacing it. Most systems can be improved one part at a time.'],
    ],
  },
  {
    slug: 'cloud-and-devops',
    name: 'Cloud and releases',
    view: 'servers',
    alt: 'The bottom layer: three servers that share the work',
    line: 'Releases that nobody has to stay up for.',
    summary: 'We set up the servers your software runs on, the pipeline that updates it, and the alerts that tell you something is wrong before a customer does.',
    when: ['Only one person knows how to release', 'You learn about outages from customers', 'The cloud bill grows and nobody can explain it'],
    get: [
      ['The same setup everywhere', 'What works on a laptop works in production.'],
      ['Automatic releases', 'With a tested way back when one goes wrong.'],
      ['Monitoring and alerts', 'The few signals that matter, sent to people who can act on them.'],
      ['Backups that have been restored', 'We rehearse the recovery and give you the steps.'],
    ],
    tools: 'Docker, AWS, DigitalOcean, Nginx, GitHub Actions, Jenkins, Linux',
    questions: [
      ['Do we need Kubernetes?', 'Probably not yet. Many products run well on one or two servers, and cost far less to look after.'],
      ['Can it run in our own cloud account?', 'Yes, and we prefer it. The accounts stay in your name from the first day.'],
    ],
  },
  {
    slug: 'ai-and-data',
    name: 'Data and AI',
    view: 'records',
    alt: 'The third layer: people, accounts and entries, with reports drawn from them',
    line: 'Useful, measured, and honest about its limits.',
    summary: 'We bring your data together so you can trust the numbers, and use AI where it does a specific job better than the way you do it now.',
    when: ['Every report takes a person a day to put together', 'Staff read or retype documents that a machine could read', 'You have been told to use AI and want to know where it would help'],
    get: [
      ['A test of the idea', 'A short trial with a pass mark we agree beforehand.'],
      ['A data pipeline', 'From where the data starts to where people make decisions with it.'],
      ['A way to check the answers', 'The system is scored against real examples, before release and after.'],
      ['The running cost', 'What each use costs and how long it takes, at your volume.'],
    ],
    tools: 'Python, PostgreSQL, vector search, Amazon Bedrock, Node.js',
    questions: [
      ['What if AI turns out to be the wrong tool?', 'Then the trial will show it, and you’ll have spent weeks finding out rather than a year.'],
      ['Where does our data go?', 'We agree that before we start and write it into the design, including which providers see it and what they may keep.'],
    ],
  },
  {
    slug: 'technical-consulting',
    name: 'Architecture and advice',
    view: 'joints',
    alt: 'All four layers from the side, showing how each one is joined to the next',
    line: 'A second opinion before the expensive decision.',
    summary: 'We review systems, check technology before you buy or invest in it, help stalled projects move again, and lead engineering part-time while you hire.',
    when: ['You are about to commit to a system for years', 'A project is late and the reasons keep changing', 'You need a head of engineering, but not full-time'],
    get: [
      ['A written review', 'What we found, in order of how much it matters.'],
      ['The risks, and what to do', 'Each with an owner, a cost and a date.'],
      ['Advice on the team', 'How the work is organised often explains the software.'],
      ['A second visit', 'We come back after the changes and check that they worked.'],
    ],
    tools: 'System design, distributed systems, security review, delivery process',
    questions: [
      ['Will you recommend yourselves for the work?', 'The review is written so that any competent team could act on it. Whether that is us is a separate decision.'],
      ['What do you need from us?', 'Read access to the code, and an hour each with the people who build it and the people who use it.'],
    ],
  },
  {
    slug: 'training-and-capacity-building',
    name: 'Training for teams',
    view: 'notes',
    alt: 'The app nearly closed up, with notes on the parts a team now looks after',
    line: 'Engineers who won’t need us next time.',
    summary: 'We teach engineering teams on their own code: how to design a backend, release safely, review each other’s work and lead a team.',
    when: ['Good engineers are stuck at the same level', 'Nobody reviews code, or reviews start arguments', 'Your best engineer has just become a manager'],
    get: [
      ['A course for your team', 'Planned around the system you run and the problems you have.'],
      ['Practical workshops', 'People write, break and fix real software.'],
      ['Notes they keep', 'Written down, so the next person to join can learn from them too.'],
      ['A check at the end', 'We look at what changed in the work, and tell you plainly.'],
    ],
    tools: 'Backend design, Docker, CI/CD, code review, TypeScript, technical leadership',
    questions: [
      ['Do you teach complete beginners?', 'Our sessions suit people already working in software. Tell us about your group and we’ll say honestly if it fits.'],
      ['In person or online?', 'In person in Abuja, or online anywhere.'],
    ],
  },
];
