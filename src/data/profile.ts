export interface Link {
  label: string;
  href: string;
  external: boolean;
}

export const profile = {
  name: 'Nikki Barry',
  title: 'Senior Software Engineer',
  location: 'Greater Dublin, Ireland',
  tagline:
    'From functional requirements to the 3 a.m. page, I build systems that scale. Then I teach others how to do the same.',
  availability: 'Open to roles in Ireland and USA',
  glance: '14+ years · AWS · distributed systems · Dublin',
  about: [
    "I'm a senior software engineer with fourteen years at Microsoft and Amazon. These days I work on DynamoDB backup and restore, which is the feature everyone wants to have and nobody wants to use.",
    'In between, I spent five years as a technical instructor, helping hundreds of people with no technical background become software engineers and cloud practitioners.',
    'I like diving deep into problems, learning new architectural patterns and technologies, working close to customers, and helping the people around me grow.',
  ],
  email: 'nikkibarry@acm.org',
  pdf: '/nikki-barry-resume.pdf',
  links: {
    linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nikki-barry-ie', external: true },
    github: { label: 'GitHub', href: 'https://github.com/nikkibarry', external: true },
    credly: { label: 'Credly', href: 'https://www.credly.com/users/nikki-barry/badges/credly', external: true },
    email: { label: 'Email', href: 'mailto:nikkibarry@acm.org', external: false },
  } satisfies Record<string, Link>,
};
