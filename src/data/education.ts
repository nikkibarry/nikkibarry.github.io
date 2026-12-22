export interface Degree {
  name: string;
  school: string;
  location: string;
  year: number;
}

export interface Certification {
  /** Display name */
  name: string;
  /** Matches `Badge.key` in credly.generated.ts; null when there is no badge. */
  credlyKey: string | null;
}

export const degree: Degree = {
  name: 'B.S. in Computer Science',
  school: 'California State University, Fullerton',
  location: 'Fullerton, CA',
  year: 2012,
};

export const certifications: Certification[] = [
  { name: 'AWS Certified Solutions Architect – Associate', credlyKey: 'aws-solutions-architect-associate' },
  { name: 'AWS Certified Cloud Practitioner', credlyKey: 'aws-cloud-practitioner' },
  { name: 'PCEP™ – Certified Entry-Level Python Programmer', credlyKey: 'pcep' },
];
