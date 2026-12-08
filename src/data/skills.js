// Skill groups. Order matters: AI & Data is intentionally placed last (secondary strength).
// `icon` is a key mapped to a react-icons component inside Skills.jsx.

export const skillGroups = [
  {
    id: 'languages',
    title: 'Languages',
    icon: 'code',
    skills: ['Java', 'Python', 'SQL', 'JavaScript'],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    icon: 'server',
    skills: ['Spring Boot', 'Flask', 'REST APIs', 'Microservices', 'Flask-SQLAlchemy'],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    icon: 'cloud',
    skills: [
      'Docker',
      'Kubernetes',
      'Terraform',
      'GitHub Actions (CI/CD)',
      'AWS (Lambda, Bedrock)',
      'Prometheus',
      'Grafana',
      'Loki',
    ],
  },
  {
    id: 'security',
    title: 'Security',
    icon: 'shield',
    skills: ['Gitleaks', 'Trivy', 'OWASP Dependency-Check', 'RBAC', 'Kubernetes NetworkPolicies'],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'database',
    skills: ['MySQL', 'SQLite', 'MongoDB'],
  },
  {
    id: 'fundamentals',
    title: 'CS Fundamentals',
    icon: 'cpu',
    skills: [
      'Data Structures & Algorithms',
      'OOP',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'Software Engineering',
    ],
  },
  {
    id: 'ai-data',
    title: 'AI & Data',
    subtitle: 'Secondary',
    icon: 'sparkles',
    skills: [
      'AI Agents',
      'Multi-Agent Systems',
      'Machine Learning',
      'Generative AI',
      'LangChain',
      'MLflow',
      'Pandas',
      'NumPy',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'wrench',
    skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebooks'],
  },
]
