/** Facts about the company. Registration details match the CAC certificate. */
export const company = {
  name: 'Cornelprime',
  legal: 'Cornelprime Technologies Ltd',
  motto: 'Built from first principles.',
  place: 'Abuja, Nigeria',
  rc: '8904709',
  incorporated: '8 October 2025',
  type: 'Private company limited by shares',
  email: 'cornelprimetech@gmail.com',
  /** Digits only, with the country code. */
  whatsapp: '2348095317097',
  phone: '+234 809 531 7097',
} as const;

export const founder = {
  name: 'Ifoghale Cornelius',
  site: 'https://cornelprime.netlify.app',
  linkedin: 'https://www.linkedin.com/in/cornelius-ifoghale',
} as const;

export const steps = [
  { name: 'Discover', body: 'We work out the problem, the limits and the budget with you, and say so if you need less than you asked for.', keep: 'A written scope' },
  { name: 'Design', body: 'We decide how the system fits together before we build it, and record what each choice costs.', keep: 'The design and its reasons' },
  { name: 'Build', body: 'You see working software every two weeks, and can change direction while it is still cheap.', keep: 'Code, tests and release pipeline' },
  { name: 'Run', body: 'We put it live, watch it, and show your team how to look after it.', keep: 'Monitoring and a runbook' },
] as const;

/** A sample of what we write down while we build. It belongs to the app in the drawing. */
export const decision = {
  number: '14',
  title: 'A retried payment never pays twice',
  rows: [
    ['We decided', 'Every transfer carries its own number. If the same number arrives again, the app returns the first answer.'],
    ['Because', 'Networks drop, and people press the button again.'],
    ['It costs', 'One more check on every transfer.'],
    ['We turned down', 'A message asking people not to press twice.'],
  ],
} as const;

/** Where the founder has led or contributed to engineering before Cornelprime. */
export const experience = [
  ['Banking', 'Accounts, transfers and loans'],
  ['Healthcare', 'A platform and the releases behind it'],
  ['Video streaming', 'Short video, delivered to phones'],
  ['Civil registration', 'OpenCRVS, used by governments to register births and deaths'],
] as const;
