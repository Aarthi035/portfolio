// Project catalogue. `tags` power the filter chips (Backend, DevOps, Cloud, AI).
// `links` are real URLs — a button is only rendered when its URL is set.

export const projectFilters = ['All', 'Backend', 'DevOps', 'Cloud', 'AI']

export const projects = [
  {
    id: 'devsecops-agentic-platform',
    featured: true,
    title: 'DevSecOps Agentic Platform',
    summary:
      'A containerised microservices platform with an AI agent service that triages CI, alert and security signals — every remediation action waits for human approval before it runs.',
    stack: ['Spring Boot', 'GitHub Actions', 'Docker', 'Kubernetes', 'Terraform'],
    tags: ['Backend', 'DevOps', 'Cloud', 'AI'],
    bullets: [
      'Built four Spring Boot microservices plus an AI agent service that diagnoses CI failures, alerts and security findings through a stateful, tool-calling workflow.',
      'Gated every remediation step behind a human-in-the-loop approval, so the agent proposes an action and a person confirms it before anything executes.',
      'Wired security scanning (Gitleaks, Trivy, OWASP Dependency-Check) and cluster hardening (Kubernetes RBAC, NetworkPolicies) straight into the pipeline.',
      'Added end-to-end observability with Prometheus, Grafana, Loki and Alertmanager; 185 agent-service tests and 12/12 evaluation scenarios pass in CI.',
    ],
    links: { github: 'https://github.com/Aarthi035/devsecops-agentic-platform' },
  },
  {
    id: 'codeguardian-patchsentinel',
    featured: true,
    title: 'PatchSentinel (CodeGuardian)',
    summary:
      'An offline, self-healing multi-agent system that localises Python bugs and ships verified repairs — without overfitting to the test suite or introducing security holes.',
    stack: ['Python', 'AST', 'NumPy', 'Streamlit', 'pytest'],
    tags: ['Backend', 'AI'],
    bullets: [
      'Built a fully offline repair pipeline that localises the faulty lines with a consensus of Tarantula, Ochiai and DStar, then generates and validates candidate patches.',
      'Added three independent validation agents — counterexample, security and regression — that score every patch, arbitrated by a weighted multiplicative rule with hard acceptance thresholds.',
      'Benchmarked on 10 buggy programs across 5 configurations: the full pipeline reaches 100% fixed with 0% overfit and 0% unsafe patches, versus 70% overfit and 10% unsafe for the test-suite-only baseline.',
    ],
    links: { github: 'https://github.com/Aarthi035/codeguardian' },
  },
  {
    id: 'devsecops-lab',
    featured: false,
    title: 'DevSecOps Lab — Hands-on DevOps Experiments',
    summary:
      'A set of progressive lab experiments covering Git workflows, containerisation, CI/CD and orchestration.',
    stack: ['Docker', 'GitHub Actions', 'Jenkins', 'Kubernetes', 'Flask'],
    tags: ['DevOps', 'Cloud'],
    bullets: [
      'Practised Git branching and pull-request workflows, and containerised Flask apps with Docker.',
      'Built CI pipelines that build and push Docker images on GitHub Actions, plus a Jenkins-in-Docker pipeline.',
      'Deployed a Python service to Kubernetes using Deployment and Service manifests.',
    ],
    links: { github: 'https://github.com/Aarthi035/devsecops-lab' },
  },
  {
    id: 'college-helpdesk-automation',
    featured: false,
    title: 'AI-Powered College Helpdesk Automation System',
    summary:
      'An agentic complaint desk where LLM agents triage, draft, self-critique and escalate student complaints — with a deterministic rules engine as an offline fallback.',
    stack: ['Flask', 'LangGraph', 'Pydantic', 'SQLite', 'ChromaDB'],
    tags: ['Backend', 'AI'],
    bullets: [
      'Built a LangGraph agent team that handles intake with PII redaction, triage, resolution, a parallel duplicate check, critic reflection, supervision and escalation, then routes each case to the least-loaded staff member.',
      'Grounded replies with five LangChain tools and ChromaDB retrieval over eight policy documents; every complaint and agent run is persisted as a replayable trace.',
      'Designed for graceful degradation — with no API key or a failing model it falls back to a keyword engine, sensitive cases always reach a human, and all model output is validated with Pydantic.',
    ],
    links: { github: 'https://github.com/Aarthi035/ai-powered-college-helpdesk' },
  },
]
