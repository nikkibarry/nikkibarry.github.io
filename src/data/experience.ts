export interface Role {
  title: string;
  org: string;
  location: string;
  /** "YYYY-MM" */
  start: string;
  /** "YYYY-MM", or null for the current role */
  end: string | null;
  bullets: string[];
}

export const experience: Role[] = [
  {
    title: 'Senior Software Engineer',
    org: 'AWS',
    location: 'Dublin, Ireland',
    start: '2025-10',
    end: null,
    bullets: [
      'Reduced storage utilisation through optimisation of backup and restore data lifecycles across distributed NoSQL infrastructure. Implemented observability, profiling, and request tracing improvements to identify and address bottlenecks.',
      'Led work to make a data-protection service simpler to operate.',
      'Collaborated with other product teams to deliver cross-team improvements to system efficiency and reduce operational load.',
    ],
  },
  {
    title: 'Senior Technical Instructor',
    org: 'AWS Cloud Institute',
    location: 'Seattle, WA',
    start: '2024-04',
    end: '2025-10',
    bullets: [
      'Delivered cloud architecture curriculum to triple-digit sized cohorts of learners.',
      'Expanded the program with 11-week course covering analyzing business requirements, developing functional requirements, architectural design, and functional testing plans, resulting in deliverable design docs and testing plans.',
      'Achieved a high AWS Cloud Practitioner certification pass rate for learners and above 4.5/5.0 instructor assessment score.',
      'Collaborated directly with curriculum developers to create and update curriculum, based on learner feedback.',
    ],
  },
  {
    title: 'Senior Technical Instructor',
    org: 'Amazon Technical Academy',
    location: 'Seattle, WA',
    start: '2020-06',
    end: '2024-04',
    bullets: [
      'First full-time Technical Instructor at ATA; built, iterated, and scaled curriculum, including adapting the programme for remote delivery during the COVID pandemic and growing cohort size 5x; achieved a very high SDE placement rate across cohorts, upskilling hundreds engineers from zero technical background.',
      'Built and maintained automated, replicable cloud sample infrastructures, based on real use cases, using CDK and CI/CD pipelines; taught learners to build their own environments using CDK and SAM.',
      'Coached 4-person learner teams through the full SDLC from business requirements and architectural design docs through to deliverable tasks and task completion tracking over a 60-day capstone project.',
    ],
  },
  {
    title: 'Software Engineer II',
    org: 'Alexa for Business, AWS',
    location: 'Seattle, WA',
    start: '2018-12',
    end: '2020-06',
    bullets: [
      'Owned internationalisation of Alexa for Business, enabling launch in new regions.',
      'Front-end lead for the A4B AWS console; mentored 2 interns, both of whom converted to full-time SDE roles.',
      'Engineering Excellence volunteer (2020): guided New Hire Orientation for incoming Amazon engineers.',
    ],
  },
  {
    title: 'Software Engineer',
    org: 'Digital Software & Videogames, Amazon',
    location: 'Seattle, WA',
    start: '2015-01',
    end: '2018-12',
    bullets: [
      'Led internationalisation of the Digital Software Library for the East Asia region, including launch on Amazon.co.jp.',
      'Integrated GSuite into Digital Software Library, establishing the first external subscription integration pattern for DSV; served as front-end subject-matter expert across the team.',
      'Collaborated directly with UX designers and other stakeholders.',
    ],
  },
  {
    title: 'Software Engineer',
    org: 'Windows Update, Microsoft',
    location: 'Redmond, WA',
    start: '2012-06',
    end: '2014-11',
    bullets: [
      'Shipped Windows Update for Windows 8 and 8.1 to hundreds of millions of devices; implemented scheduling window feature and application update optimisations.',
    ],
  },
];
