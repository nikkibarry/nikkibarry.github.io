export interface SkillGroup {
  name: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  { name: 'Languages', items: ['Java', 'C/C++', 'JavaScript', 'TypeScript', 'Python'] },
  {
    name: 'Cloud & Infrastructure',
    items: ['AWS', 'DynamoDB', 'Lambda', 'CloudFormation (CDK, SAM)', 'ECS/Fargate', 'Docker', 'API Gateway', 'Kinesis', 'VPC', 'CloudWatch', 'S3', 'ElastiCache', 'Microservices', 'REST APIs', 'Infrastructure-as-Code', 'Distributed Systems'],
  },
  {
    name: 'Storage & Data',
    items: ['Storage Modelling', 'Object Lifecycle Management', 'Backup & Restore', 'Cross-Region Replication'],
  },
  {
    name: 'Testing & Automation',
    items: ['JUnit', 'TestNG', 'PyTest', 'Mocking Frameworks', 'Automated Pipeline Testing'],
  },
  {
    name: 'SDLC & Engineering Practice',
    items: ['System Design', 'Architecture Documentation', 'Code Review', 'Static Analysis', 'Git', 'Operational Excellence', 'Observability', 'Idempotency', 'Scrum', 'Kanban', 'CI/CD', 'Smithy', 'OpenAPI', 'Internationalization (i18n)', 'AI-Assisted Development'],
  },
  {
    name: 'Domains',
    items: ['Backend Systems', 'Scalability', 'Resilience', 'Fault Tolerance', 'Cloud-Native Architecture', 'Distributed Systems'],
  },
];
