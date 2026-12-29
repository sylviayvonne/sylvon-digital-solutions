export const company = {
  name: 'Sylvon Digital Solutions',
  shortName: 'Sylvon',
  description:
    'Sylvon Digital Solutions is a technology solutions provider specializing in website development, website management, WordPress development and custom software solutions.',
}

export const contactDetails = {
  email: 'sylvontech5@gmail.com',
  phone: '0791 001 424',
  phoneHref: 'tel:+254791001424',
  whatsappUrl: 'https://wa.me/254791001424',
}

export type ServiceGroup = 'Build' | 'Grow' | 'Run'
export type ServiceTone = 'primary' | 'accent' | 'ink' | 'surface'

export type Service = {
  title: string
  description: string
  group: ServiceGroup
  tone: ServiceTone
}

export const services: Service[] = [
  {
    title: 'Website development',
    description: 'Fast, responsive websites designed around your business and built to perform.',
    group: 'Build',
    tone: 'primary',
  },
  {
    title: 'WordPress development',
    description: 'Custom themes, plugins and content setups your team can update without touching code.',
    group: 'Build',
    tone: 'accent',
  },
  {
    title: 'Software development',
    description: 'Custom software and web apps shaped around how your business actually works.',
    group: 'Build',
    tone: 'ink',
  },
  {
    title: 'Social Media Management',
    description:
      'Consistent content planning, branded graphics, post scheduling, and audience engagement to grow your brand online.',
    group: 'Grow',
    tone: 'surface',
  },
  {
    title: 'Search Engine Optimization (SEO)',
    description:
      'Technical and on-page SEO optimization, keyword strategy, and performance tracking to boost your Google visibility.',
    group: 'Grow',
    tone: 'accent',
  },
  {
    title: 'Website maintenance',
    description: 'Updates, backups and fixes handled before they turn into problems.',
    group: 'Run',
    tone: 'surface',
  },
  {
    title: 'Website hosting management',
    description: 'Hosting set up, monitored and managed so your site stays online.',
    group: 'Run',
    tone: 'surface',
  },
  {
    title: 'Domain management',
    description: 'Registrations, renewals and DNS records looked after for you.',
    group: 'Run',
    tone: 'surface',
  },
  {
    title: 'Email configuration',
    description: 'Business email set up properly on your domain, ready to send and receive.',
    group: 'Run',
    tone: 'surface',
  },
  {
    title: 'Database management',
    description: 'Databases designed, tuned and backed up for reliable performance.',
    group: 'Run',
    tone: 'surface',
  },
  {
    title: 'Technical support',
    description: 'Friendly, responsive help whenever you need a hand with your systems.',
    group: 'Run',
    tone: 'accent',
  },
]

export type Reason = {
  title: string
  description: string
}

export const reasons: Reason[] = [
  {
    title: 'Reliable technical support',
    description: 'Dependable help when things go wrong, and the upkeep that stops them going wrong.',
  },
  {
    title: 'Responsive communication',
    description: 'Clear answers and quick replies. No jargon, no runaround.',
  },
  {
    title: 'Customized solutions',
    description: 'Built around your business instead of squeezed into a template.',
  },
  {
    title: 'Website security and maintenance',
    description: 'Updates, backups and monitoring that keep your site safe and fast.',
  },
  {
    title: 'Ongoing technical support',
    description: 'We stay on after launch to keep everything running smoothly.',
  },
]
