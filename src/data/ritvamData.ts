export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
  layer: string;
  enforcementMode: string;
}

export interface ChokepointNode {
  id: 'inbound' | 'policy' | 'execution' | 'audit';
  kicker: string;
  title: string;
  description: string;
  countLabel: string;
  relationLabel: string;
  components: string[];
  connectedTo: ('inbound' | 'policy' | 'execution' | 'audit')[];
}

export interface DesignPrinciple {
  index: string;
  code: string;
  title: string;
  summary: string;
  detail: string;
}

export interface FaqItem {
  index: string;
  question: string;
  answer: string;
}

export interface InfoModalContent {
  title: string;
  category: string;
  body: string[];
}

export const GOVERNANCE_CAPABILITIES: CapabilityItem[] = [
  {
    index: '01',
    title: 'Model access control',
    description:
      'Control which teams and agents can use which LLMs — enforced per role, sensitivity, and cost policy.',
    layer: 'Identity & Routing',
    enforcementMode: 'Role + Sensitivity Gate',
  },
  {
    index: '02',
    title: 'Prompt policies',
    description:
      'Block injection, jailbreaks, and policy-violating inputs before they reach a model.',
    layer: 'Deterministic + Classifier',
    enforcementMode: 'Fail-Closed Gate',
  },
  {
    index: '03',
    title: 'Data access policies',
    description:
      'Control which agents read which sources per tenant. Disconnecting an integration stops it immediately.',
    layer: 'Tenant Isolation',
    enforcementMode: 'Instant Revocation',
  },
  {
    index: '04',
    title: 'Agent execution rights',
    description:
      'Define what each agent may do — not just which model it uses. Block bulk actions and sensitive operations at the enforcement layer.',
    layer: 'Tool & Action Chokepoint',
    enforcementMode: 'Action Scope Lock',
  },
  {
    index: '05',
    title: 'Approval workflows',
    description:
      'High-risk and bulk actions pause for human sign-off. Every approval is logged with a durable, auditable record.',
    layer: 'Human-in-the-Loop',
    enforcementMode: 'Paused Pending Sign-off',
  },
  {
    index: '06',
    title: 'Human escalations',
    description:
      'Edge cases and policy violations route to human supervisors. Agents surface uncertainty; humans decide.',
    layer: 'Supervisor Routing',
    enforcementMode: 'Escalation Queue',
  },
  {
    index: '07',
    title: 'Audit trails',
    description:
      'Every governance event writes an immutable row — policy changes, blocks, approvals, access denials. Ready for compliance reviews.',
    layer: '2-Year Retention API',
    enforcementMode: 'Append-Only Ledger',
  },
  {
    index: '08',
    title: 'Compliance controls',
    description:
      'Evidence-grade governance artifacts for BFSI, legal, and regulated buyers.',
    layer: 'Regulatory Readiness',
    enforcementMode: 'Evidence Export',
  },
];

export const CHOKEPOINT_NODES: ChokepointNode[] = [
  {
    id: 'inbound',
    kicker: 'Layer 01 · Ingress',
    title: 'Mandatory Chokepoint',
    description:
      'Every LLM call, prompt, and agent request passes through Ritvam before reaching any external or local model.',
    countLabel: '2 inspection passes',
    relationLabel:
      'Deterministic rules run first as the fast pass; a semantic classifier backs them for injection, exfiltration, and impersonation.',
    components: ['Prompt Policies', 'Injection Filter', 'Jailbreak Guard', 'Semantic Classifier'],
    connectedTo: ['policy'],
  },
  {
    id: 'policy',
    kicker: 'Layer 02 · Authority',
    title: 'Model & Data Policies',
    description:
      'Enforces which teams and agents access which LLMs and tenant data sources per role, sensitivity, and cost policy.',
    countLabel: '3 policy scopes',
    relationLabel:
      'Tenant-scoped data policies bind directly to model routing; disconnecting an integration revokes agent read access immediately.',
    components: ['Model Access Control', 'Tenant Data Scope', 'Cost & Role Limits'],
    connectedTo: ['inbound', 'execution', 'audit'],
  },
  {
    id: 'execution',
    kicker: 'Layer 03 · Action Gate',
    title: 'Execution & Escalation',
    description:
      'Constrains what each agent may do, pausing high-risk or bulk actions for human sign-off and routing edge cases to supervisors.',
    countLabel: '3 human gates',
    relationLabel:
      'Agents surface uncertainty and bulk operations at the chokepoint; critical guardrails fail closed even if upstream services are unreachable.',
    components: ['Agent Execution Rights', 'Approval Workflows', 'Human Escalations'],
    connectedTo: ['policy', 'audit'],
  },
  {
    id: 'audit',
    kicker: 'Layer 04 · Evidence',
    title: 'Immutable Audit Trail',
    description:
      'Writes an immutable row for every policy change, block, approval, and access denial — retained for two years and queryable via API.',
    countLabel: '2-yr retention',
    relationLabel:
      'Every governance decision produces evidence-grade compliance artifacts for BFSI, legal, and CISO security reviews.',
    components: ['Immutable Rows', 'Approval Records', 'Compliance Artifacts', 'Query API'],
    connectedTo: ['policy', 'execution'],
  },
];

export const DESIGN_PRINCIPLES: DesignPrinciple[] = [
  {
    index: '01',
    code: 'PR.01',
    title: 'Architectural, not advisory',
    summary:
      'Enforcement sits at a chokepoint an agent cannot bypass.',
    detail:
      "An agent that simply doesn't call the governance layer is still governed.",
  },
  {
    index: '02',
    code: 'PR.02',
    title: 'Critical controls fail safe',
    summary:
      'A control disabled whenever the governance server is unreachable is not a real control.',
    detail:
      'Critical guardrails (data exfiltration, injection) fail closed even offline. Lower-severity checks remain fail-open.',
  },
  {
    index: '03',
    code: 'PR.03',
    title: 'Compliance artifacts persist',
    summary:
      'The audit trail, retention, and approval records are the evidence a security questionnaire asks for.',
    detail:
      'Two-year retention, queryable via API — table stakes, not polish.',
  },
  {
    index: '04',
    code: 'PR.04',
    title: 'Guardrails are layered',
    summary:
      'Deterministic rules are the cheap, fast first pass.',
    detail:
      'A semantic/classifier layer backs them for the categories that matter most — injection, exfiltration, impersonation.',
  },
];

export const SHADOW_AI_SIGNALS = [
  'Employees are using unmanaged AI tools with no visibility.',
  'Agents are executing automated workflows outside IT controls.',
  'Sensitive data is moving through systems with no audit trail.',
];

export const FAQS: FaqItem[] = [
  {
    index: 'Q.01',
    question: 'What is Ritvam?',
    answer:
      "Ritvam is THQ.Digital's enterprise AI governance plane. It provides centralised control over every AI agent, model call, and automated action across your organization, backed by an immutable audit trail built for regulated buyers.",
  },
  {
    index: 'Q.02',
    question: 'Can an agent bypass Ritvam?',
    answer:
      "No. Enforcement sits at the architectural chokepoint in front of model calls and execution paths — not as an optional SDK helper. Even an agent that doesn't explicitly invoke governance hooks remains governed.",
  },
  {
    index: 'Q.03',
    question: 'What happens when the governance server is unreachable?',
    answer:
      'Critical guardrails — including data exfiltration and prompt injection protection — are engineered to fail closed even offline. Lower-severity checks remain fail-open so routine workflows never stall unnecessarily.',
  },
  {
    index: 'Q.04',
    question: 'How does the audit trail work?',
    answer:
      'Every governance event writes an immutable row: policy changes, prompt blocks, human approvals, and access denials. Records persist with two-year retention and are directly queryable via API for security and compliance reviews.',
  },
  {
    index: 'Q.05',
    question: 'What kinds of approval workflows are supported?',
    answer:
      'High-risk operations, sensitive data reads, and bulk agent actions pause automatically at the execution layer for human sign-off. Edge cases and policy uncertainty route directly to human supervisors, with every decision logged.',
  },
  {
    index: 'Q.06',
    question: 'Is Ritvam suitable for regulated industries?',
    answer:
      'Yes. Ritvam is designed specifically for BFSI, legal, and regulated enterprises that require evidence-grade governance artifacts, tenant-level data isolation, and architectural CISO-ready fail-safe guarantees.',
  },
  {
    index: 'Q.07',
    question: 'Can we define custom governance policies?',
    answer:
      'Yes. Set guardrails once per team, role, sensitivity tier, cost threshold, or data source integration — combining fast deterministic rules with semantic classifier layers for injection, exfiltration, and impersonation.',
  },
];

export const FOOTER_COLUMNS = {
  about: ['About Us', 'Platform', 'Governance', 'Intelligence', 'Inference', 'Workforce'],
  infrastructure: ['GPU Monk'],
  resources: ['Documentation', 'Case Studies', 'Blog', 'Changelog'],
  legal: ['Privacy Policy', 'Terms of Service', 'Refund Policy'],
};

export const INFO_MODAL_DETAILS: Record<string, InfoModalContent> = {
  'About Us': {
    title: 'THQ.Digital · Clarity2Cloud Technology Pvt. Ltd.',
    category: 'About',
    body: [
      'THQ.Digital builds enterprise AI control planes and infrastructure designed for regulated industries including BFSI and legal sectors.',
      'Ritvam is our dedicated AI governance plane — engineered so security, compliance, and platform teams govern every agent and model call from a single chokepoint.',
    ],
  },
  Platform: {
    title: 'THQ.Digital Control Plane',
    category: 'Platform',
    body: [
      'Centralises model routing, tenant data scoping, deterministic and semantic guardrails, human-in-the-loop approvals, and two-year immutable audit retention.',
    ],
  },
  Governance: {
    title: 'Ritvam AI Governance (Beta)',
    category: 'Governance',
    body: [
      'Mandatory chokepoint enforcement in front of every LLM call and automated agent action, pairing zero-bypass architecture with fail-closed critical guardrails.',
    ],
  },
  Intelligence: {
    title: 'Layered Semantic Guardrails',
    category: 'Intelligence',
    body: [
      'Pairs low-latency deterministic policy passes with semantic classifiers tuned for prompt injection, data exfiltration, and impersonation detection.',
    ],
  },
  Inference: {
    title: 'Governed Model Routing',
    category: 'Inference',
    body: [
      'Route teams and agents to approved LLMs per role, data sensitivity classification, and cost policy without fracturing developer ergonomics.',
    ],
  },
  Workforce: {
    title: 'Human Escalations & Approvals',
    category: 'Workforce',
    body: [
      'Agents surface uncertainty and bulk operations; human supervisors review, approve, or deny with durable auditable records.',
    ],
  },
  'GPU Monk': {
    title: 'GPU Monk — AI Infrastructure',
    category: 'AI Infrastructure',
    body: [
      'High-efficiency GPU orchestration and compute infrastructure within the THQ.Digital and Clarity2Cloud ecosystem, supporting enterprise inference workloads.',
    ],
  },
  Documentation: {
    title: 'Ritvam Governance Documentation',
    category: 'Resources',
    body: [
      'Covers chokepoint deployment topologies, policy schema definitions, fail-closed vs fail-open guardrail classifications, and Audit Trail Query API endpoints.',
    ],
  },
  'Case Studies': {
    title: 'Regulated Enterprise Case Studies',
    category: 'Resources',
    body: [
      'See how BFSI and legal teams eliminate Shadow AI blind spots while keeping agent workflows moving with evidence-grade compliance logs.',
    ],
  },
  Blog: {
    title: 'THQ.Digital Engineering Notes',
    category: 'Resources',
    body: [
      'Architectural writing on mandatory chokepoints, fail-safe governance under network partitions, and CISO security review readiness.',
    ],
  },
  Changelog: {
    title: 'Governance Beta Changelog',
    category: 'Resources',
    body: [
      'Current release: Governance Beta — immutable two-year audit ledger, tenant-scoped integration kill-switches, and layered semantic exfiltration checks.',
    ],
  },
  'Privacy Policy': {
    title: 'Privacy Policy',
    category: 'Connect & Legal',
    body: [
      'THQ.Digital (a venture of Clarity2Cloud Technology Pvt. Ltd.) processes waitlist and demo inquiry details exclusively to respond to your governance onboarding request.',
    ],
  },
  'Terms of Service': {
    title: 'Terms of Service',
    category: 'Connect & Legal',
    body: [
      'Access to the Ritvam Governance Beta plane is governed by enterprise evaluation terms and tenant-isolated security commitments.',
    ],
  },
  'Refund Policy': {
    title: 'Refund Policy',
    category: 'Connect & Legal',
    body: [
      'Enterprise subscriptions and beta agreements follow Clarity2Cloud Technology Pvt. Ltd. billing schedules and SLA terms.',
    ],
  },
};
