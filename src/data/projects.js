// Project catalogue. `tags` power the filter chips (Backend, DevOps, Cloud, AI).
// `links` are real URLs — a button is only rendered when its URL is set.

export const projectFilters = ['All', 'Backend', 'DevOps', 'Cloud', 'AI']

export const projects = [
  {
    id: 'devsecops-agentic-platform',
    featured: true,
    title: 'DevSecOps Agentic Platform',
    summary:
      'A microservices platform with an AI agent service that triages CI, alert and security signals — with a human in the loop before anything runs.',
    stack: ['Spring Boot', 'GitHub Actions', 'Docker', 'Kubernetes', 'Terraform'],
    tags: ['Backend', 'DevOps', 'Cloud', 'AI'],
    bullets: [
      'Four Spring Boot microservices plus an AI agent service that diagnoses CI failures, alerts and security findings; human approval is required before any action executes.',
      'CI/CD security scanning with Gitleaks, Trivy and OWASP Dependency-Check, plus Kubernetes RBAC and NetworkPolicies.',
      'Observability with Prometheus, Grafana, Loki and Alertmanager; 185 agent-service tests and 12/12 evaluation scenarios pass in CI.',
    ],
    links: { github: 'https://github.com/Aarthi035/devsecops-agentic-platform' },
  },
  {
    id: 'codeguardian-patchsentinel',
    featured: true,
    title: 'PatchSentinel (CodeGuardian)',
    summary:
      'An offline, self-healing multi-agent system that automatically repairs Python bugs without overfitting or introducing security holes.',
    stack: ['Python', 'AST', 'NumPy', 'Streamlit', 'pytest'],
    tags: ['Backend', 'AI'],
    bullets: [
      'Localises the faulty lines with a consensus of Tarantula, Ochiai and DStar, then generates and validates candidate patches.',
      'Three independent validation agents (counterexample, security, regression) score every patch, arbitrated by a weighted multiplicative rule with hard acceptance thresholds.',
      'Benchmarked on 10 buggy programs across 5 configurations: the test-suite-only baseline ships 70% overfit and 10% unsafe patches, while the full pipeline reaches 100% fixed with 0% overfit and 0% unsafe.',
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
      'Git branching and pull-request workflows, with Flask apps containerised using Docker.',
      'A GitHub Actions pipeline that builds and pushes a Docker image, and a Jenkins-in-Docker pipeline.',
      'Deploying a Python service to Kubernetes with Deployment and Service manifests.',
    ],
    links: { github: 'https://github.com/Aarthi035/devsecops-lab' },
  },
  {
    id: 'college-helpdesk-automation',
    featured: false,
    title: 'AI-Powered College Helpdesk Automation System',
    summary:
      'A role-based web application that routes student complaints through a database-driven workflow.',
    stack: ['Flask', 'SQLite', 'Flask-SQLAlchemy', 'HTML', 'CSS', 'JavaScript'],
    tags: ['Backend'],
    bullets: [
      'Role-based application for student complaints with authentication.',
      'Complaint categorisation, priority and status tracking.',
      'Database-driven workflows for students, staff and administrators.',
    ],
    links: {},
  },
]
