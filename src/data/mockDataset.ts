import {
  JobRecord,
  Mentor,
  LearningPath,
  MarketTrendsData,
  UserProfile,
  CareerRoadmap,
  InterviewQuestion,
  ApplicationTrackerItem,
  NotificationItem,
} from '../types';

// Canonical skills catalog
export const CANONICAL_SKILLS = [
  'Python', 'JavaScript', 'TypeScript', 'React', 'Node.js', 'Next.js',
  'PyTorch', 'TensorFlow', 'Scikit-Learn', 'Machine Learning', 'Deep Learning',
  'Natural Language Processing', 'Large Language Models (LLMs)', 'Computer Vision',
  'Docker', 'Kubernetes', 'AWS', 'Google Cloud Platform', 'Azure', 'Terraform',
  'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL', 'REST APIs', 'FastAPI',
  'Java', 'Spring Boot', 'C++', 'Go', 'Rust', 'Kafka', 'Apache Spark',
  'System Design', 'CI/CD', 'Git', 'Linux', 'Microservices', 'SQL',
  'Tailwind CSS', 'Vue.js', 'Angular', 'Cybersecurity', 'Solidity', 'Web3',
  'DevOps', 'Data Structures & Algorithms', 'Data Engineering', 'MLOps'
];

// Sample Initial User Profile
export const DEFAULT_USER_PROFILE: UserProfile = {
  id: 'usr_001',
  name: 'Arjun Sharma',
  email: 'arjun.sharma@campus.edu',
  phone: '+91 98765 43210',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  headline: 'Final-Year Computer Science Student | Aspiring AI & Full-Stack Engineer',
  bio: 'Passionate about building scalable AI-integrated web applications, transformer models, and distributed systems. Seeking high-impact entry-level AI/ML or Software Engineering roles.',
  education: [
    {
      id: 'edu_1',
      degree: 'Bachelor of Technology (B.Tech)',
      fieldOfStudy: 'Computer Science and Engineering',
      institution: 'National Institute of Technology',
      graduationYear: 2026,
      gradeGpa: '8.8 / 10 CGPA'
    }
  ],
  experience: [
    {
      id: 'exp_1',
      title: 'Machine Learning Engineering Intern',
      company: 'NeuroTech AI Labs',
      location: 'Bangalore, India (Remote)',
      startDate: 'May 2025',
      endDate: 'August 2025',
      isCurrent: false,
      description: 'Fine-tuned open-source LLMs using LoRA/QLoRA for automated support ticket triaging. Reduced inference latency by 35% through ONNX runtime optimization.',
      technologies: ['Python', 'PyTorch', 'HuggingFace', 'FastAPI', 'Docker']
    }
  ],
  projects: [
    {
      id: 'proj_1',
      title: 'MediVision - Multimodal Medical Report Analyzer',
      description: 'Built a full-stack clinical diagnostics assistant combining Vision-Language Models with interactive React visualization and vector database search.',
      technologies: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Qdrant'],
      link: 'https://github.com/example/medivision',
      achievements: ['Won 1st Place at Inter-College AI Hackathon 2025', 'Processed 10k+ synthetic radiology cases with 94% accuracy']
    },
    {
      id: 'proj_2',
      title: 'Distributed Stream Analytics Pipeline',
      description: 'Architected an event-driven telemetry pipeline processing 50k events/sec using Kafka and Apache Spark streaming with Grafana dashboards.',
      technologies: ['Go', 'Kafka', 'Apache Spark', 'Docker', 'PostgreSQL'],
      link: 'https://github.com/example/stream-pipe'
    }
  ],
  certifications: [
    {
      id: 'cert_1',
      title: 'AWS Certified Solutions Architect – Associate',
      issuer: 'Amazon Web Services',
      issueDate: 'Jan 2025',
      credentialUrl: 'https://aws.amazon.com'
    },
    {
      id: 'cert_2',
      title: 'Deep Learning Specialization',
      issuer: 'DeepLearning.AI / Coursera',
      issueDate: 'Nov 2024'
    }
  ],
  technicalSkills: [
    { name: 'Python', proficiency: 92, category: 'Programming Languages' },
    { name: 'Machine Learning', proficiency: 85, category: 'AI & Data' },
    { name: 'SQL', proficiency: 82, category: 'Databases' },
    { name: 'React', proficiency: 80, category: 'Frontend' },
    { name: 'TypeScript', proficiency: 78, category: 'Programming Languages' },
    { name: 'FastAPI', proficiency: 75, category: 'Backend' },
    { name: 'PostgreSQL', proficiency: 76, category: 'Databases' },
    { name: 'Git', proficiency: 85, category: 'Tools' },
    { name: 'PyTorch', proficiency: 70, category: 'AI & Data' },
    { name: 'Docker', proficiency: 58, category: 'DevOps & Cloud' },
    { name: 'Kubernetes', proficiency: 32, category: 'DevOps & Cloud' },
    { name: 'AWS', proficiency: 65, category: 'DevOps & Cloud' },
    { name: 'System Design', proficiency: 50, category: 'Core CS' },
    { name: 'MLOps', proficiency: 42, category: 'AI & Data' }
  ],
  softSkills: [
    'Technical Problem Solving',
    'Cross-functional Communication',
    'Agile Collaboration',
    'Rapid Self-Learning',
    'Analytical Thinking'
  ],
  preferences: {
    preferredRoles: ['AI Engineer', 'Machine Learning Engineer', 'Full Stack Developer', 'Software Engineer'],
    preferredLocations: ['Bangalore', 'Hyderabad', 'Remote', 'Pune', 'Gurgaon'],
    workMode: ['Remote', 'Hybrid'],
    expectedSalaryMinLpa: 12,
    expectedSalaryMaxLpa: 24,
    workLifeBalanceImportance: 8,
    careerGrowthImportance: 9,
    targetIndustries: ['AI & Machine Learning', 'FinTech', 'SaaS', 'HealthTech', 'E-Commerce'],
    primaryCareerGoal: 'Lead engineering on impactful generative AI & scalable cloud products.'
  },
  careerReadinessScore: 84,
  gamification: {
    xp: 2850,
    level: 5,
    currentLevelXp: 850,
    nextLevelXp: 1200,
    streakDays: 14,
    weeklyGoalCompletedHours: 6.5,
    weeklyGoalTargetHours: 10,
    badges: [
      {
        id: 'badge_1',
        title: 'Resume Master',
        icon: 'FileCheck',
        description: 'Achieved an ATS optimization score greater than 85%',
        category: 'Resume',
        isUnlocked: true,
        unlockedAt: '2026-02-10',
        xpValue: 250
      },
      {
        id: 'badge_2',
        title: 'Docker Initiate',
        icon: 'Box',
        description: 'Completed Containerization roadmap module',
        category: 'Skill',
        isUnlocked: true,
        unlockedAt: '2026-02-14',
        xpValue: 300
      },
      {
        id: 'badge_3',
        title: 'Interview Ace',
        icon: 'Mic',
        description: 'Scored 85%+ in technical mock interview simulation',
        category: 'Interview',
        isUnlocked: true,
        unlockedAt: '2026-02-18',
        xpValue: 400
      },
      {
        id: 'badge_4',
        title: '14-Day Streak',
        icon: 'Flame',
        description: 'Maintained a 14-day continuous learning streak',
        category: 'Streak',
        isUnlocked: true,
        unlockedAt: '2026-02-22',
        xpValue: 500
      },
      {
        id: 'badge_5',
        title: 'Kubernetes Conqueror',
        icon: 'Award',
        description: 'Master advanced container orchestration with K8s',
        category: 'Skill',
        isUnlocked: false,
        xpValue: 600
      }
    ],
    recentActivities: [
      {
        id: 'act_1',
        title: 'Completed "Docker Multi-stage Builds" Sandbox',
        xpGained: 150,
        timestamp: '2 hours ago',
        icon: 'Box'
      },
      {
        id: 'act_2',
        title: 'AI Mock Interview: Full-Stack System Design (Score: 86%)',
        xpGained: 250,
        timestamp: 'Yesterday',
        icon: 'Mic'
      },
      {
        id: 'act_3',
        title: 'Optimized Resume ATS compatibility for Zomato AI Engineer',
        xpGained: 100,
        timestamp: '3 days ago',
        icon: 'FileText'
      }
    ]
  }
};

// Alternative Demo Profiles for instant testing
export const DEMO_PROFILES: { id: string; label: string; profile: UserProfile }[] = [
  {
    id: 'ai_student',
    label: 'Arjun Sharma (AI/ML & Full-Stack)',
    profile: DEFAULT_USER_PROFILE
  },
  {
    id: 'frontend_dev',
    label: 'Priya Patel (Frontend & UI/UX Specialist)',
    profile: {
      ...DEFAULT_USER_PROFILE,
      id: 'usr_002',
      name: 'Priya Patel',
      headline: 'Frontend Engineer | React, Next.js & UI Architecture',
      bio: 'Focused on creating high-performance, accessible, and delight-inducing digital experiences.',
      technicalSkills: [
        { name: 'React', proficiency: 95, category: 'Frontend' },
        { name: 'TypeScript', proficiency: 90, category: 'Programming Languages' },
        { name: 'Next.js', proficiency: 88, category: 'Frontend' },
        { name: 'Tailwind CSS', proficiency: 96, category: 'Frontend' },
        { name: 'JavaScript', proficiency: 94, category: 'Programming Languages' },
        { name: 'GraphQL', proficiency: 75, category: 'Databases' },
        { name: 'Node.js', proficiency: 72, category: 'Backend' },
        { name: 'Docker', proficiency: 40, category: 'DevOps & Cloud' },
        { name: 'Python', proficiency: 45, category: 'Programming Languages' }
      ],
      preferences: {
        preferredRoles: ['Frontend Engineer', 'UI Engineer', 'Full Stack Developer', 'Design Technologist'],
        preferredLocations: ['Bangalore', 'Mumbai', 'Remote'],
        workMode: ['Remote', 'Hybrid'],
        expectedSalaryMinLpa: 10,
        expectedSalaryMaxLpa: 20,
        workLifeBalanceImportance: 9,
        careerGrowthImportance: 8,
        targetIndustries: ['SaaS', 'EdTech', 'FinTech', 'E-Commerce'],
        primaryCareerGoal: 'Architect modular design systems and fast web client architectures.'
      },
      careerReadinessScore: 88
    }
  },
  {
    id: 'devops_eng',
    label: 'Alex Chen (Cloud & DevOps Engineer)',
    profile: {
      ...DEFAULT_USER_PROFILE,
      id: 'usr_003',
      name: 'Alex Chen',
      headline: 'Cloud & Platform Engineer | AWS, Kubernetes, Terraform',
      bio: 'Enthusiastic about infrastructure as code, zero-downtime deployments, and cloud observability.',
      technicalSkills: [
        { name: 'Docker', proficiency: 92, category: 'DevOps & Cloud' },
        { name: 'Kubernetes', proficiency: 85, category: 'DevOps & Cloud' },
        { name: 'AWS', proficiency: 88, category: 'DevOps & Cloud' },
        { name: 'Terraform', proficiency: 80, category: 'DevOps & Cloud' },
        { name: 'Linux', proficiency: 90, category: 'Core CS' },
        { name: 'Python', proficiency: 75, category: 'Programming Languages' },
        { name: 'Go', proficiency: 70, category: 'Programming Languages' },
        { name: 'CI/CD', proficiency: 88, category: 'DevOps & Cloud' },
        { name: 'React', proficiency: 35, category: 'Frontend' }
      ],
      preferences: {
        preferredRoles: ['DevOps Engineer', 'Cloud Engineer', 'Site Reliability Engineer (SRE)', 'Platform Engineer'],
        preferredLocations: ['Bangalore', 'Hyderabad', 'Remote', 'Pune'],
        workMode: ['Remote', 'Hybrid'],
        expectedSalaryMinLpa: 14,
        expectedSalaryMaxLpa: 28,
        workLifeBalanceImportance: 7,
        careerGrowthImportance: 9,
        targetIndustries: ['Cloud Infrastructure', 'FinTech', 'Enterprise SaaS'],
        primaryCareerGoal: 'Build hyper-resilient automated cloud platforms.'
      },
      careerReadinessScore: 82
    }
  }
];

// Helper to generate 100+ Jobs and 50+ Internships programmatically with rich variance
const RAW_COMPANIES = [
  { name: 'Google', domain: 'Cloud & AI', logo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=60&auto=format&fit=crop&q=80', rating: 4.6, wlb: 8.5, culture: 9.0, stability: 9.5 },
  { name: 'Microsoft', domain: 'Enterprise & AI', logo: 'https://images.unsplash.com/photo-1583321500900-82807e458f3c?w=60&auto=format&fit=crop&q=80', rating: 4.5, wlb: 8.8, culture: 8.9, stability: 9.4 },
  { name: 'Amazon', domain: 'Cloud & E-Commerce', logo: 'https://images.unsplash.com/photo-1523474253246-72dc9426f6da?w=60&auto=format&fit=crop&q=80', rating: 4.1, wlb: 6.8, culture: 7.8, stability: 9.2 },
  { name: 'Razorpay', domain: 'FinTech & Payments', logo: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=60&auto=format&fit=crop&q=80', rating: 4.4, wlb: 7.9, culture: 8.7, stability: 8.8 },
  { name: 'Zomato', domain: 'Consumer Tech & AI', logo: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=60&auto=format&fit=crop&q=80', rating: 4.3, wlb: 7.4, culture: 8.5, stability: 8.6 },
  { name: 'CRED', domain: 'FinTech & High Scale', logo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=60&auto=format&fit=crop&q=80', rating: 4.2, wlb: 7.0, culture: 8.4, stability: 8.5 },
  { name: 'Swiggy', domain: 'Logistics & Quick Commerce', logo: 'https://images.unsplash.com/photo-1526367790999-0150786686a2?w=60&auto=format&fit=crop&q=80', rating: 4.2, wlb: 7.5, culture: 8.2, stability: 8.4 },
  { name: 'Databricks', domain: 'Data & AI Systems', logo: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=60&auto=format&fit=crop&q=80', rating: 4.7, wlb: 8.4, culture: 9.2, stability: 9.1 },
  { name: 'NVIDIA', domain: 'Accelerated Computing & AI', logo: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=60&auto=format&fit=crop&q=80', rating: 4.8, wlb: 8.9, culture: 9.4, stability: 9.6 },
  { name: 'Atlassian', domain: 'Developer Productivity', logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=60&auto=format&fit=crop&q=80', rating: 4.6, wlb: 9.2, culture: 9.3, stability: 9.0 },
  { name: 'Postman', domain: 'API Infrastructure', logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=60&auto=format&fit=crop&q=80', rating: 4.5, wlb: 8.6, culture: 8.9, stability: 8.7 },
  { name: 'Zepto', domain: 'Quick Commerce & Logistics', logo: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=60&auto=format&fit=crop&q=80', rating: 4.0, wlb: 6.5, culture: 7.9, stability: 8.2 },
  { name: 'Scale AI', domain: 'Generative AI & Data', logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=60&auto=format&fit=crop&q=80', rating: 4.3, wlb: 7.2, culture: 8.3, stability: 8.9 },
  { name: 'Anthropic Labs (Partner)', domain: 'AI Safety & LLMs', logo: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=60&auto=format&fit=crop&q=80', rating: 4.8, wlb: 8.7, culture: 9.5, stability: 9.3 },
  { name: 'PhonePe', domain: 'Digital Payments & Cloud', logo: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=60&auto=format&fit=crop&q=80', rating: 4.4, wlb: 7.8, culture: 8.6, stability: 9.0 },
  { name: 'InMobi', domain: 'AdTech & AI Platforms', logo: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=60&auto=format&fit=crop&q=80', rating: 4.2, wlb: 8.1, culture: 8.2, stability: 8.5 },
  { name: 'Zerodha', domain: 'FinTech & Open Source', logo: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=60&auto=format&fit=crop&q=80', rating: 4.8, wlb: 9.5, culture: 9.6, stability: 9.4 },
  { name: 'Fractal Analytics', domain: 'AI & Decision Sciences', logo: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=60&auto=format&fit=crop&q=80', rating: 4.3, wlb: 8.3, culture: 8.4, stability: 8.6 }
];

const LOCATIONS = ['Bangalore', 'Hyderabad', 'Pune', 'Gurgaon', 'Mumbai', 'Chennai', 'Remote'];
const WORK_MODES: ('Remote' | 'Hybrid' | 'On-site')[] = ['Remote', 'Hybrid', 'On-site', 'Remote', 'Hybrid'];
const SOURCES: ('LinkedIn' | 'Indeed' | 'Naukri' | 'Wellfound' | 'GitHub Jobs' | 'Company Portal' | 'Internshala')[] = [
  'LinkedIn', 'Wellfound', 'Indeed', 'Naukri', 'GitHub Jobs', 'Company Portal'
];

interface JobTemplate {
  title: string;
  dept: string;
  expLevel: 'Internship' | 'Entry-Level (0-2 yrs)' | 'Mid-Level (2-5 yrs)' | 'Senior (5+ yrs)';
  expYears: number;
  salaryMin: number;
  salaryMax: number;
  stipend?: number;
  reqSkills: string[];
  prefSkills: string[];
  desc: string;
  resps: string[];
  benefits: string[];
}

const JOB_TEMPLATES: JobTemplate[] = [
  {
    title: 'Associate AI Engineer',
    dept: 'Machine Learning & Research',
    expLevel: 'Entry-Level (0-2 yrs)',
    expYears: 1,
    salaryMin: 14,
    salaryMax: 22,
    reqSkills: ['Python', 'PyTorch', 'Machine Learning', 'SQL', 'FastAPI'],
    prefSkills: ['Large Language Models (LLMs)', 'Docker', 'HuggingFace', 'PostgreSQL'],
    desc: 'Work on productionizing generative AI models, vector search retrieval pipelines, and building scalable inference microservices.',
    resps: [
      'Implement RAG (Retrieval-Augmented Generation) architectures for enterprise semantic search.',
      'Optimize model latency using quantization and tensor acceleration libraries.',
      'Collaborate with backend teams to integrate RESTful AI APIs.'
    ],
    benefits: ['Comprehensive Health Insurance', 'Generous Learning Stipend (₹1.5L/yr)', 'Flexible Work Options', 'Stock Options / RSUs']
  },
  {
    title: 'Junior Machine Learning Engineer',
    dept: 'Data Science & AI',
    expLevel: 'Entry-Level (0-2 yrs)',
    expYears: 0,
    salaryMin: 12,
    salaryMax: 18,
    reqSkills: ['Python', 'Scikit-Learn', 'Machine Learning', 'SQL', 'Git'],
    prefSkills: ['PyTorch', 'Docker', 'FastAPI', 'Pandas'],
    desc: 'Design, train, and validate predictive machine learning models across massive customer interaction datasets.',
    resps: [
      'Preprocess large unstructured text and tabular datasets for training.',
      'Perform rigorous statistical feature engineering and cross-validation.',
      'Deploy reproducible model training pipelines.'
    ],
    benefits: ['Hybrid Policy (2 days home)', 'Mental Wellness Allowance', 'Catered Gourmet Meals', 'Annual Tech Budget']
  },
  {
    title: 'Full Stack Software Engineer',
    dept: 'Core Product Engineering',
    expLevel: 'Entry-Level (0-2 yrs)',
    expYears: 1,
    salaryMin: 13,
    salaryMax: 20,
    reqSkills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'REST APIs'],
    prefSkills: ['Next.js', 'Docker', 'Tailwind CSS', 'Redis'],
    desc: 'Build high-traffic, mission-critical web applications powering millions of daily transactions with responsive modern UI.',
    resps: [
      'Develop end-to-end full stack features with modular React components and secure API endpoints.',
      'Write comprehensive unit and integration test suites.',
      'Optimize SQL queries and database schemas for maximum throughput.'
    ],
    benefits: ['Unlimited Paid Time Off', 'Home Office Setup Grant (₹50k)', 'Performance Bonuses', 'Parental Leave']
  },
  {
    title: 'Frontend Engineer (React / TypeScript)',
    dept: 'Design Systems & Web',
    expLevel: 'Entry-Level (0-2 yrs)',
    expYears: 1,
    salaryMin: 11,
    salaryMax: 18,
    reqSkills: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Git'],
    prefSkills: ['Next.js', 'GraphQL', 'System Design', 'Figma'],
    desc: 'Craft intuitive, lightning-fast UI experiences, component design systems, and rich interactive data dashboards.',
    resps: [
      'Build reusable accessible UI component libraries following WCAG AA standards.',
      'Optimize Core Web Vitals and browser rendering performance.',
      'Collaborate closely with UI/UX designers to translate Figma tokens into code.'
    ],
    benefits: ['Full Remote Flexibility', 'Wellness & Gym Reimbursement', 'Annual Company Offsites', 'Latest MacBook Pro M3']
  },
  {
    title: 'Backend Platform Engineer',
    dept: 'Distributed Systems',
    expLevel: 'Entry-Level (0-2 yrs)',
    expYears: 1,
    salaryMin: 14,
    salaryMax: 24,
    reqSkills: ['Python', 'Node.js', 'PostgreSQL', 'REST APIs', 'SQL'],
    prefSkills: ['Docker', 'Kafka', 'Redis', 'Microservices', 'FastAPI'],
    desc: 'Engineer resilient backend microservices, real-time message buses, and distributed storage systems handling peak loads.',
    resps: [
      'Design high-availability RESTful and gRPC API contracts.',
      'Implement distributed caching strategies with Redis and message brokering with Kafka.',
      'Conduct automated vulnerability scans and load stress testing.'
    ],
    benefits: ['Relocation Assistance', 'Zero-deductible Health Care', 'Quarterly Skill Upskilling Bonuses', 'Stock Grants']
  },
  {
    title: 'DevOps & Cloud Systems Engineer',
    dept: 'Infrastructure & SRE',
    expLevel: 'Entry-Level (0-2 yrs)',
    expYears: 1,
    salaryMin: 15,
    salaryMax: 25,
    reqSkills: ['Docker', 'Kubernetes', 'AWS', 'Linux', 'CI/CD'],
    prefSkills: ['Terraform', 'Python', 'Go', 'Git'],
    desc: 'Automate multi-region cloud infrastructure, container orchestration, and continuous integration/continuous delivery pipelines.',
    resps: [
      'Maintain Kubernetes clusters with automated auto-scaling and health monitoring.',
      'Write Infrastructure as Code (IaC) templates in Terraform.',
      'Build robust GitHub Actions CI/CD pipelines with automated vulnerability checks.'
    ],
    benefits: ['AWS Certification Sponsorships', 'Competitive ESOPs', 'Flexible Working Hours', 'Mobile & Internet Reimbursement']
  },
  {
    title: 'Generative AI & LLM Systems Engineer',
    dept: 'Applied AI Research',
    expLevel: 'Mid-Level (2-5 yrs)',
    expYears: 2,
    salaryMin: 22,
    salaryMax: 36,
    reqSkills: ['Python', 'PyTorch', 'Large Language Models (LLMs)', 'Docker', 'FastAPI'],
    prefSkills: ['MLOps', 'Kubernetes', 'PostgreSQL', 'Natural Language Processing'],
    desc: 'Lead the architecture of agentic workflows, fine-tuned transformer models, and low-latency LLM serving infrastructure.',
    resps: [
      'Fine-tune state-of-the-art open-weight models for domain-specific coding and analytical reasoning.',
      'Build scalable multi-agent reasoning graphs and real-time evaluation benchmarks.',
      'Deploy models using vLLM and TensorRT-LLM on GPU clusters.'
    ],
    benefits: ['Top Tier Equity Compensation', 'Conference Travel Grant', 'Executive Mentorship Program', 'Generous Relocation Package']
  },
  {
    title: 'Data Engineer (Pipelines & Streaming)',
    dept: 'Big Data Platforms',
    expLevel: 'Entry-Level (0-2 yrs)',
    expYears: 1,
    salaryMin: 13,
    salaryMax: 21,
    reqSkills: ['Python', 'SQL', 'PostgreSQL', 'Git', 'Apache Spark'],
    prefSkills: ['Kafka', 'Docker', 'AWS', 'Data Engineering'],
    desc: 'Construct reliable ETL/ELT pipelines, real-time data streaming architectures, and unified analytics warehouses.',
    resps: [
      'Build scalable data ingestion pipelines processing terabytes of transactional telemetry.',
      'Model efficient star and snowflake schemas in cloud data warehouses.',
      'Ensure high data quality and automated anomaly detection.'
    ],
    benefits: ['Comprehensive Medical Cover', 'Annual Learning Allowance', 'Hybrid Work Model', 'Employee Stock Purchase Plan']
  },
  {
    title: 'Cybersecurity & Application Security Analyst',
    dept: 'Information Security',
    expLevel: 'Entry-Level (0-2 yrs)',
    expYears: 1,
    salaryMin: 12,
    salaryMax: 19,
    reqSkills: ['Linux', 'Python', 'Cybersecurity', 'Git', 'REST APIs'],
    prefSkills: ['Docker', 'AWS', 'CI/CD', 'SQL'],
    desc: 'Audit web application source code, perform automated penetration testing, and fortify cloud infrastructure against threats.',
    resps: [
      'Conduct regular SAST/DAST security code audits across pull requests.',
      'Manage identity access management (IAM) policies and secret rotation.',
      'Investigate security telemetry and incident response playbooks.'
    ],
    benefits: ['Security Certification Reimbursements (OSCP/CISSP)', 'Comprehensive Health & Life Insurance', 'WFH Allowance', 'Annual Bonus']
  },
  {
    title: 'Site Reliability Engineer (SRE)',
    dept: 'Platform & Reliability',
    expLevel: 'Mid-Level (2-5 yrs)',
    expYears: 2,
    salaryMin: 18,
    salaryMax: 28,
    reqSkills: ['Linux', 'Docker', 'Kubernetes', 'AWS', 'Python'],
    prefSkills: ['Terraform', 'CI/CD', 'Go', 'System Design'],
    desc: 'Own the uptime, latency, and operational health of globally distributed, high-throughput cloud services.',
    resps: [
      'Define Service Level Objectives (SLOs) and Error Budgets with engineering teams.',
      'Architect automated disaster recovery and chaos engineering simulations.',
      'Build observability dashboards using Prometheus, OpenTelemetry, and Grafana.'
    ],
    benefits: ['On-call Compensation Bonus', 'Annual Wellness Allowance', 'Generous Retirement Matching', 'Remote-First Culture']
  },
  {
    title: 'NLP & Speech AI Specialist',
    dept: 'AI Speech & Cognitive Labs',
    expLevel: 'Entry-Level (0-2 yrs)',
    expYears: 1,
    salaryMin: 16,
    salaryMax: 26,
    reqSkills: ['Python', 'PyTorch', 'Natural Language Processing', 'Machine Learning', 'FastAPI'],
    prefSkills: ['Large Language Models (LLMs)', 'Docker', 'Deep Learning'],
    desc: 'Develop cutting-edge speech recognition, acoustic synthesis, and multilingual conversational AI systems.',
    resps: [
      'Train voice synthesis and low-latency acoustic models for real-time speech interfaces.',
      'Build domain-specific sentiment analysis and intent extraction classifiers.',
      'Publish research insights and patent findings.'
    ],
    benefits: ['Patent Filing Rewards (₹1 Lakh per patent)', 'Full Healthcare for Family', 'Flexible Hours', 'Stock Options']
  }
];

const INTERNSHIP_TEMPLATES: JobTemplate[] = [
  {
    title: 'AI Research & Engineering Intern',
    dept: 'Applied AI Research Labs',
    expLevel: 'Internship',
    expYears: 0,
    salaryMin: 0,
    salaryMax: 0,
    stipend: 65000,
    reqSkills: ['Python', 'PyTorch', 'Machine Learning', 'Git'],
    prefSkills: ['Large Language Models (LLMs)', 'FastAPI', 'SQL'],
    desc: 'Work alongside senior AI scientists on cutting-edge transformer evaluation, synthetic dataset generation, and model benchmarking.',
    resps: [
      'Implement baseline model experiments and document comparative metric curves.',
      'Assist in curating and cleaning high-quality training corpora.',
      'Present research findings in weekly group seminars.'
    ],
    benefits: ['PPO (Pre-Placement Offer) potential', 'Direct Mentorship by Principal AI Scientists', 'Free Lunch & Snacks', 'Certificate & Recommendation']
  },
  {
    title: 'Software Engineering Intern (Full Stack)',
    dept: 'Core Web Platform',
    expLevel: 'Internship',
    expYears: 0,
    salaryMin: 0,
    salaryMax: 0,
    stipend: 50000,
    reqSkills: ['React', 'TypeScript', 'JavaScript', 'Node.js', 'Git'],
    prefSkills: ['PostgreSQL', 'Tailwind CSS', 'REST APIs'],
    desc: 'Develop user-facing features on modern React web applications and integrate REST microservices in an agile team.',
    resps: [
      'Write clean, modular TypeScript code with React hooks and Tailwind styling.',
      'Participate in daily standups and peer code reviews.',
      'Build responsive, cross-browser compatible layouts.'
    ],
    benefits: ['Full PPO Consideration for 2026 Batch', 'Dedicated 1-on-1 Senior Mentor', 'Equipment Provided (MacBook)', 'Fun Team Offsites']
  },
  {
    title: 'Data Science & Analytics Intern',
    dept: 'Business Intelligence',
    expLevel: 'Internship',
    expYears: 0,
    salaryMin: 0,
    salaryMax: 0,
    stipend: 45000,
    reqSkills: ['Python', 'SQL', 'Scikit-Learn', 'Git'],
    prefSkills: ['Machine Learning', 'PostgreSQL', 'Data Engineering'],
    desc: 'Analyze user behavior telemetry, build retention models, and generate automated executive insight dashboards.',
    resps: [
      'Write complex SQL queries to aggregate multi-million row activity logs.',
      'Construct automated data visualization dashboards in Python.',
      'Present actionable business recommendations to product managers.'
    ],
    benefits: ['Fast-track PPO Interview', 'Coursera/DataCamp Learning Subscriptions', 'Flexible Working Hours', 'Intern Certificate']
  },
  {
    title: 'Cloud & DevOps Intern',
    dept: 'Infrastructure Engineering',
    expLevel: 'Internship',
    expYears: 0,
    salaryMin: 0,
    salaryMax: 0,
    stipend: 55000,
    reqSkills: ['Linux', 'Docker', 'Git', 'Python'],
    prefSkills: ['Kubernetes', 'AWS', 'CI/CD'],
    desc: 'Gain hands-on experience containerizing legacy services, building CI/CD test workflows, and managing cloud environments.',
    resps: [
      'Containerize microservices with Docker and multi-stage builds.',
      'Automate linting and unit test execution via GitHub Actions.',
      'Monitor container resource utilization and log aggregation.'
    ],
    benefits: ['AWS Certification Reimbursement', 'High PPO Conversion Rate', 'Hybrid Work Options', 'Stipend + Travel Allowance']
  },
  {
    title: 'Backend Systems Intern',
    dept: 'Platform Architecture',
    expLevel: 'Internship',
    expYears: 0,
    salaryMin: 0,
    salaryMax: 0,
    stipend: 48000,
    reqSkills: ['Python', 'Node.js', 'SQL', 'REST APIs'],
    prefSkills: ['PostgreSQL', 'Docker', 'Redis'],
    desc: 'Collaborate with senior distributed systems engineers on building high-performance APIs and data caching layers.',
    resps: [
      'Build CRUD endpoints and schema migrations.',
      'Write integration tests for API boundary conditions.',
      'Optimize query indexes and Redis key structures.'
    ],
    benefits: ['Full PPO Eligibility', 'Weekly Masterclasses by Engineering Directors', 'Free Transport/Cab Facility', 'Certificate']
  },
  {
    title: 'Frontend & UI/UX Engineering Intern',
    dept: 'Design Systems',
    expLevel: 'Internship',
    expYears: 0,
    salaryMin: 0,
    salaryMax: 0,
    stipend: 42000,
    reqSkills: ['React', 'JavaScript', 'Tailwind CSS', 'Git'],
    prefSkills: ['TypeScript', 'Next.js', 'Figma'],
    desc: 'Work on cutting-edge interactive web UI, micro-animations, and design system component development.',
    resps: [
      'Translate design wireframes into pixel-perfect accessible components.',
      'Implement smooth state animations with Framer Motion.',
      'Conduct cross-browser manual and automated UI testing.'
    ],
    benefits: ['High PPO Conversion', 'Figma Pro & FrontendMasters Licenses', 'Remote Working Allowance', 'Mentorship']
  }
];

// Generate 100+ Jobs and 50+ Internships
export function generateDemoDataset(): { jobs: JobRecord[]; internships: JobRecord[] } {
  const jobs: JobRecord[] = [];
  const internships: JobRecord[] = [];

  let jobCounter = 1;
  let internshipCounter = 1;

  // Generate 105 Jobs
  for (let i = 0; i < 105; i++) {
    const tmpl = JOB_TEMPLATES[i % JOB_TEMPLATES.length];
    const company = RAW_COMPANIES[i % RAW_COMPANIES.length];
    const location = LOCATIONS[i % LOCATIONS.length];
    const workMode = WORK_MODES[(i * 3) % WORK_MODES.length];
    const source = SOURCES[i % SOURCES.length];

    // Variations in salary based on company and location
    const locMultiplier = location === 'Bangalore' ? 1.15 : location === 'Gurgaon' || location === 'Mumbai' ? 1.1 : location === 'Remote' ? 1.05 : 0.95;
    const compMultiplier = company.rating > 4.5 ? 1.2 : company.rating > 4.2 ? 1.05 : 0.95;
    const salMin = Math.round(tmpl.salaryMin * locMultiplier * compMultiplier);
    const salMax = Math.round(tmpl.salaryMax * locMultiplier * compMultiplier);
    const normalizedSalary = Math.round((salMin + salMax) / 2);

    // Calculate happiness breakdown based on company + workMode
    const wlbScore = Math.min(10, Math.max(5.5, Number((company.wlb + (workMode === 'Remote' ? 1.0 : workMode === 'Hybrid' ? 0.4 : -0.6)).toFixed(1))));
    const compScore = Math.min(10, Math.max(6.0, Number((company.stability + (salMax > 20 ? 0.8 : 0.2)).toFixed(1))));
    const growthScore = Math.min(10, Math.max(6.0, Number((company.culture + (company.domain.includes('AI') ? 0.9 : 0.3)).toFixed(1))));
    const cultureScore = company.culture;
    const commuteScore = workMode === 'Remote' ? 9.8 : workMode === 'Hybrid' ? 8.2 : 6.5;

    const overallHappiness = Number(((wlbScore * 0.25) + (compScore * 0.2) + (growthScore * 0.25) + (cultureScore * 0.15) + (commuteScore * 0.15)).toFixed(1));

    const postDaysAgo = (i * 2) % 28 + 1;
    const deadlineDays = 30 - postDaysAgo;

    jobs.push({
      id: `job_${String(jobCounter++).padStart(3, '0')}`,
      title: tmpl.title,
      company: company.name,
      companyLogo: company.logo,
      location: workMode === 'Remote' ? `${location} (Remote)` : location,
      workMode: workMode,
      type: 'job',
      department: tmpl.dept,
      experienceLevel: tmpl.expLevel,
      experienceYearsRequired: tmpl.expYears,
      salaryMinLpa: salMin,
      salaryMaxLpa: salMax,
      normalizedAnnualSalaryLpa: normalizedSalary,
      requiredSkills: tmpl.reqSkills,
      preferredSkills: tmpl.prefSkills,
      canonicalTags: Array.from(new Set([...tmpl.reqSkills, ...tmpl.prefSkills])),
      description: `${company.name} is seeking a dynamic ${tmpl.title} to join our ${tmpl.dept} division. ${tmpl.desc}`,
      responsibilities: tmpl.resps,
      qualifications: [
        `Bachelor's or Master's degree in Computer Science, AI, Information Technology, or related discipline.`,
        `Demonstrated proficiency in ${tmpl.reqSkills.slice(0, 3).join(', ')}.`,
        `Strong grasp of algorithmic problem-solving and clean code engineering.`
      ],
      benefits: tmpl.benefits,
      source: source,
      sourceUrl: `https://${company.name.toLowerCase().replace(/[^a-z]/g, '')}.careers/job/${jobCounter}`,
      postedDate: `${postDaysAgo} days ago`,
      deadline: `${deadlineDays} days remaining`,
      happinessScore: overallHappiness,
      happinessBreakdown: {
        workLifeBalance: wlbScore,
        compensationFairness: compScore,
        growthPotential: growthScore,
        cultureAndStability: cultureScore,
        flexibilityAndCommute: commuteScore
      }
    });
  }

  // Generate 55 Internships
  for (let i = 0; i < 55; i++) {
    const tmpl = INTERNSHIP_TEMPLATES[i % INTERNSHIP_TEMPLATES.length];
    const company = RAW_COMPANIES[(i + 3) % RAW_COMPANIES.length];
    const location = LOCATIONS[(i + 2) % LOCATIONS.length];
    const workMode = WORK_MODES[(i * 2) % WORK_MODES.length];
    const source = (i % 3 === 0 ? 'Internshala' : SOURCES[i % SOURCES.length]) as any;

    const baseStipend = tmpl.stipend || 45000;
    const compStipendMultiplier = company.rating > 4.5 ? 1.3 : company.rating > 4.2 ? 1.1 : 1.0;
    const finalMonthlyStipend = Math.round(baseStipend * compStipendMultiplier);
    const annualizedLpa = Number(((finalMonthlyStipend * 12) / 100000).toFixed(1));

    const wlbScore = Math.min(10, Math.max(6.0, Number((company.wlb + (workMode === 'Remote' ? 0.8 : 0.2)).toFixed(1))));
    const compScore = Math.min(10, Math.max(6.5, Number((finalMonthlyStipend > 50000 ? 9.0 : 7.8))));
    const growthScore = Math.min(10, Math.max(7.0, Number((company.culture + 0.8).toFixed(1))));
    const overallHappiness = Number(((wlbScore * 0.25) + (compScore * 0.25) + (growthScore * 0.3) + (company.culture * 0.2)).toFixed(1));

    const postDaysAgo = (i * 3) % 21 + 1;

    internships.push({
      id: `int_${String(internshipCounter++).padStart(3, '0')}`,
      title: tmpl.title,
      company: company.name,
      companyLogo: company.logo,
      location: workMode === 'Remote' ? `${location} (Remote)` : location,
      workMode: workMode,
      type: 'internship',
      department: tmpl.dept,
      experienceLevel: 'Internship',
      experienceYearsRequired: 0,
      stipendMonthlyInr: finalMonthlyStipend,
      normalizedAnnualSalaryLpa: annualizedLpa,
      requiredSkills: tmpl.reqSkills,
      preferredSkills: tmpl.prefSkills,
      canonicalTags: Array.from(new Set([...tmpl.reqSkills, ...tmpl.prefSkills])),
      description: `Join ${company.name}'s elite internship program as a ${tmpl.title}. ${tmpl.desc}`,
      responsibilities: tmpl.resps,
      qualifications: [
        'Currently pursuing Bachelor\'s/Master\'s in Computer Science or related STEM field (2025/2026 Batch).',
        `Strong fundamentals in ${tmpl.reqSkills.slice(0, 2).join(' & ')}.`,
        'Eager curiosity to build and ship production software.'
      ],
      benefits: tmpl.benefits,
      source: source,
      sourceUrl: `https://${company.name.toLowerCase().replace(/[^a-z]/g, '')}.careers/internship/${internshipCounter}`,
      postedDate: `${postDaysAgo} days ago`,
      deadline: `${25 - postDaysAgo} days remaining`,
      happinessScore: overallHappiness,
      happinessBreakdown: {
        workLifeBalance: wlbScore,
        compensationFairness: compScore,
        growthPotential: growthScore,
        cultureAndStability: company.culture,
        flexibilityAndCommute: workMode === 'Remote' ? 9.5 : 8.0
      }
    });
  }

  return { jobs, internships };
}

export const { jobs: INITIAL_JOBS, internships: INITIAL_INTERNSHIPS } = generateDemoDataset();
export const ALL_OPPORTUNITIES = [...INITIAL_JOBS, ...INITIAL_INTERNSHIPS];

// Mentors Dataset
export const MENTORS_DATASET: Mentor[] = [
  {
    id: 'men_001',
    name: 'Dr. Vikramaditya Rao',
    role: 'Principal AI Scientist & Research Lead',
    company: 'Databricks',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    experienceYears: 12,
    industry: 'AI & Data Systems',
    expertiseSkills: ['PyTorch', 'Large Language Models (LLMs)', 'Machine Learning', 'MLOps', 'Distributed Systems'],
    bio: 'Ex-Google AI researcher with 15+ published papers. Passionate about mentoring students in navigating transformer architectures, RAG pipelines, and PhD/Industry research careers.',
    rating: 4.96,
    reviewsCount: 142,
    availableDays: ['Tuesdays', 'Thursdays', 'Saturdays'],
    sessionSlots: ['6:00 PM - 6:45 PM IST', '7:00 PM - 7:45 PM IST', '11:00 AM - 11:45 AM IST'],
    hourlyRate: 'Free (Community Mentor)',
    topTopics: ['AI Research Career Roadmap', 'Transformer Architecture Deep Dive', 'MLOps System Design']
  },
  {
    id: 'men_002',
    name: 'Ananya Deshmukh',
    role: 'Staff Software Engineer & Tech Lead',
    company: 'Google Cloud',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    experienceYears: 9,
    industry: 'Cloud Infrastructure & Distributed Systems',
    expertiseSkills: ['Kubernetes', 'Docker', 'System Design', 'Go', 'AWS', 'Microservices'],
    bio: 'Leading high-throughput Kubernetes networking and microservices platforms at Google. Have guided 100+ engineers through FAANG system design and mock interviews.',
    rating: 4.92,
    reviewsCount: 118,
    availableDays: ['Wednesdays', 'Saturdays', 'Sundays'],
    sessionSlots: ['5:30 PM - 6:15 PM IST', '8:00 PM - 8:45 PM IST'],
    hourlyRate: 'Free (Open Mentorship)',
    topTopics: ['FAANG System Design Interview', 'Kubernetes & Docker in Production', 'Transitioning to Senior Engineer']
  },
  {
    id: 'men_003',
    name: 'Karthik Subramanian',
    role: 'VP of Engineering',
    company: 'Razorpay',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    experienceYears: 14,
    industry: 'FinTech & High Scale Platforms',
    expertiseSkills: ['System Design', 'PostgreSQL', 'Node.js', 'FinTech', 'Engineering Leadership'],
    bio: 'Scaled payment gateways handling billions in monthly volume. Helping aspiring engineering graduates break into high-growth unicorns and product leadership.',
    rating: 4.88,
    reviewsCount: 95,
    availableDays: ['Mondays', 'Fridays'],
    sessionSlots: ['7:00 PM - 7:45 PM IST', '8:15 PM - 9:00 PM IST'],
    hourlyRate: 'Free (Community)',
    topTopics: ['FinTech Architecture', 'Campus to Startup Offer Strategy', 'Engineering Leadership & Salary Negotiation']
  },
  {
    id: 'men_004',
    name: 'Sarah Jenkins',
    role: 'Senior Frontend Architect',
    company: 'Atlassian',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    experienceYears: 8,
    industry: 'Developer Tools & SaaS',
    expertiseSkills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Web Performance'],
    bio: 'Core contributor to design systems and large-scale micro-frontends. Specializes in portfolio reviews, frontend system design, and modern Web APIs.',
    rating: 4.95,
    reviewsCount: 86,
    availableDays: ['Tuesdays', 'Sundays'],
    sessionSlots: ['6:30 PM - 7:15 PM IST', '10:00 AM - 10:45 AM IST'],
    hourlyRate: 'Free (Community)',
    topTopics: ['Frontend System Design', 'Portfolio & Code Review', 'Web Performance Optimization']
  },
  {
    id: 'men_005',
    name: 'Rohan Mehta',
    role: 'Director of AI Engineering',
    company: 'Zomato',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    experienceYears: 11,
    industry: 'Consumer Tech & AI Applications',
    expertiseSkills: ['Machine Learning', 'Python', 'Large Language Models (LLMs)', 'FastAPI', 'Data Engineering'],
    bio: 'Architected real-time recommendation engines and generative AI food discovery bots. Enjoys helping students bridge the gap between academic theory and production ML systems.',
    rating: 4.89,
    reviewsCount: 77,
    availableDays: ['Thursdays', 'Saturdays'],
    sessionSlots: ['8:00 PM - 8:45 PM IST'],
    hourlyRate: 'Free (Community)',
    topTopics: ['Productionizing ML Models', 'RAG & Vector Database Architecture', 'Interview Prep for Consumer Tech']
  },
  {
    id: 'men_006',
    name: 'Elena Rostova',
    role: 'Staff SRE & Security Lead',
    company: 'Microsoft',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    experienceYears: 10,
    industry: 'Enterprise Security & Cloud',
    expertiseSkills: ['Cybersecurity', 'Linux', 'AWS', 'Kubernetes', 'Terraform'],
    bio: 'Specialist in threat modeling, cloud posture hardening, and zero-trust SRE architectures. Helping candidates prepare for DevSecOps and SRE roles.',
    rating: 4.91,
    reviewsCount: 64,
    availableDays: ['Fridays', 'Sundays'],
    sessionSlots: ['5:00 PM - 5:45 PM IST', '7:00 PM - 7:45 PM IST'],
    hourlyRate: 'Free (Open Mentorship)',
    topTopics: ['Cloud Security Blueprinting', 'DevSecOps Best Practices', 'SRE Incident Troubleshooting']
  }
];

// Curated Learning Paths
export const LEARNING_PATHS_DATASET: LearningPath[] = [
  {
    id: 'lp_docker',
    skillName: 'Docker & Containerization',
    targetRole: 'AI Engineer / Full-Stack Developer',
    whyItMatters: 'Essential for creating reproducible microservices, packaging ML models into portable images, and deploying to cloud clusters.',
    jobDemandContext: 'Required by 68% of your matched AI and Software Engineering opportunities.',
    estimatedTotalHours: 14,
    difficulty: 'Intermediate',
    xpReward: 350,
    modules: [
      {
        id: 'mod_d1',
        title: '1. Docker Fundamentals & Architecture',
        description: 'Understand the daemon, images vs containers, layers, storage drivers, and the container runtime ecosystem.',
        durationHours: 3,
        level: 'Beginner',
        topics: ['Virtual Machines vs Containers', 'Docker Engine & CLI', 'Namespaces & Cgroups', 'Image Layers & Cache'],
        practiceProject: {
          title: 'Containerize a Multi-service FastAPI & React App',
          description: 'Write optimal Dockerfiles with non-root users and `.dockerignore` filters.',
          deliverable: 'Clean Dockerfile & container running on port 8000.'
        },
        resources: [
          { title: 'Official Docker Documentation - Getting Started', type: 'Documentation', url: 'https://docs.docker.com/get-started/', isFree: true, provider: 'Docker Docs' },
          { title: 'Containerization in 60 Minutes (Video)', type: 'Video', url: 'https://youtube.com', isFree: true, provider: 'freeCodeCamp' }
        ],
        completed: true
      },
      {
        id: 'mod_d2',
        title: '2. Multi-Stage Builds & Image Optimization',
        description: 'Reduce image sizes from 1.2GB to 85MB using Alpine/Distroless bases and multistage compilation.',
        durationHours: 4,
        level: 'Intermediate',
        topics: ['Multi-stage syntax', 'Alpine vs Debian vs Distroless', 'Layer caching optimization', 'Security scanning with Trivy'],
        practiceProject: {
          title: 'Slimming Down a PyTorch / ONNX Inference Image',
          description: 'Package an AI embedding service reducing container build time by 60% and size to under 150MB.',
          deliverable: 'Minimalist Docker image published to local registry.'
        },
        resources: [
          { title: 'Docker Best Practices for Python & AI', type: 'Documentation', url: 'https://docs.docker.com/develop/develop-images/dockerfile_best-practices/', isFree: true, provider: 'Docker Official' },
          { title: 'Interactive Container Labs Sandbox', type: 'Interactive Sandbox', url: 'https://play-with-docker.com', isFree: true, provider: 'Docker Community' }
        ],
        completed: true
      },
      {
        id: 'mod_d3',
        title: '3. Docker Compose & Networking',
        description: 'Orchestrate multi-container stacks containing Frontend, API, Redis Cache, and PostgreSQL with health checks and volumes.',
        durationHours: 4,
        level: 'Intermediate',
        topics: ['docker-compose.yml specification', 'Bridge networks & DNS discovery', 'Named volumes & persistence', 'Environment variable hierarchies'],
        practiceProject: {
          title: 'Full-Stack Microservices Compose Stack',
          description: 'Run React UI + FastAPI + Postgres + Redis with automatic restart policies and migration hooks.',
          deliverable: 'One-command `docker compose up -d` development stack.'
        },
        resources: [
          { title: 'Docker Compose In-Depth Architecture', type: 'Documentation', url: 'https://docs.docker.com/compose/', isFree: true, provider: 'Docker Docs' }
        ],
        completed: false
      },
      {
        id: 'mod_d4',
        title: '4. Production Deployment & Container Registry Publishing',
        description: 'Push images to Amazon ECR / Docker Hub and deploy securely to AWS ECS or Google Cloud Run.',
        durationHours: 3,
        level: 'Advanced',
        topics: ['Container registries & tagging strategies', 'Cloud Run & ECS deployments', 'Secret management in containers', 'Graceful shutdown handling'],
        practiceProject: {
          title: 'Automated CI/CD Pipeline to Cloud Registry',
          description: 'Write a GitHub Action to test, build, and publish versioned container images.',
          deliverable: 'Live automated CI/CD pipeline.'
        },
        resources: [
          { title: 'Deploying Containers to Cloud Run Guide', type: 'Documentation', url: 'https://cloud.google.com/run/docs', isFree: true, provider: 'Google Cloud' }
        ],
        completed: false
      }
    ]
  },
  {
    id: 'lp_pytorch',
    skillName: 'PyTorch & Deep Learning Foundations',
    targetRole: 'AI Engineer / Machine Learning Specialist',
    whyItMatters: 'The industry-standard tensor computation and deep neural network framework across OpenAI, Meta, Google, and top AI labs.',
    jobDemandContext: 'Required by 82% of your target AI & Machine Learning roles.',
    estimatedTotalHours: 20,
    difficulty: 'Intermediate',
    xpReward: 450,
    modules: [
      {
        id: 'mod_p1',
        title: '1. Tensors, Autograd & Compute Graphs',
        description: 'Master tensor mechanics, GPU device management (CUDA/MPS), automatic differentiation, and custom autograd functions.',
        durationHours: 4,
        level: 'Beginner',
        topics: ['Tensor operations & broadcasting', 'Computational graphs & backpropagation', 'CUDA device transfers', 'torch.autograd internals'],
        practiceProject: {
          title: 'Building a Neural Network from Scratch in Pure PyTorch',
          description: 'Implement forward/backward pass and SGD optimizer without `nn.Module`.',
          deliverable: 'Jupyter notebook achieving 98% on MNIST.'
        },
        resources: [
          { title: 'Deep Learning with PyTorch: A 60 Minute Blitz', type: 'Documentation', url: 'https://pytorch.org/tutorials/beginner/deep_learning_60min_blitz.html', isFree: true, provider: 'PyTorch Official' }
        ],
        completed: true
      },
      {
        id: 'mod_p2',
        title: '2. Neural Network Architectures with `torch.nn`',
        description: 'Build convolutional networks, recurrent cells, and residual blocks with custom loss functions and optimizers.',
        durationHours: 5,
        level: 'Intermediate',
        topics: ['`nn.Module` subclasses', 'Custom layers & initialization', 'AdamW & Cosine Annealing schedules', 'Dropout, BatchNorm & LayerNorm'],
        practiceProject: {
          title: 'Vision Classifier with ResNet Residual Blocks',
          description: 'Train a vision classifier using data augmentation pipelines and TensorBoard telemetry.',
          deliverable: 'Trained model weights with evaluation curves.'
        },
        resources: [
          { title: 'Stanford CS231n Convolutional Networks', type: 'Course', url: 'https://cs231n.stanford.edu', isFree: true, provider: 'Stanford University' }
        ],
        completed: false
      },
      {
        id: 'mod_p3',
        title: '3. Transformer Architectures & Attention Mechanisms',
        description: 'Construct multi-head self-attention, positional embeddings, and encoder-decoder transformer blocks from first principles.',
        durationHours: 6,
        level: 'Advanced',
        topics: ['Scaled Dot-Product Attention', 'Multi-Head Attention mechanisms', 'Rotary Positional Embeddings (RoPE)', 'KV Caching for autoregressive decoding'],
        practiceProject: {
          title: 'Mini-GPT: Character-Level Autoregressive Transformer',
          description: 'Build a small decoder-only transformer and train it on Shakespeare or code snippets.',
          deliverable: 'Working text generator with temperature and top-p sampling.'
        },
        resources: [
          { title: 'The Annotated Transformer Guide', type: 'Documentation', url: 'https://nlp.seas.harvard.edu/annotated-transformer/', isFree: true, provider: 'Harvard NLP' }
        ],
        completed: false
      },
      {
        id: 'mod_p4',
        title: '4. Model Quantization, ONNX Export & Low-Latency Serving',
        description: 'Convert PyTorch models to ONNX runtime, apply dynamic 8-bit quantization, and serve via FastAPI.',
        durationHours: 5,
        level: 'Advanced',
        topics: ['ONNX graph optimization', 'INT8 dynamic & static quantization', 'TorchScript / TorchDynamo compilation', 'FastAPI async inference servers'],
        practiceProject: {
          title: 'Ultra-low Latency Inference API',
          description: 'Serve a quantized transformer model achieving <15ms p95 latency.',
          deliverable: 'Benchmark report and production FastAPI endpoint.'
        },
        resources: [
          { title: 'PyTorch Model Serving & Optimization Guide', type: 'Documentation', url: 'https://pytorch.org/tutorials/recipes/recipes_index.html', isFree: true, provider: 'PyTorch Docs' }
        ],
        completed: false
      }
    ]
  },
  {
    id: 'lp_k8s',
    skillName: 'Kubernetes & Cloud Native Systems',
    targetRole: 'DevOps / Platform Engineer',
    whyItMatters: 'Industry standard for orchestrating, self-healing, and scaling distributed microservice clusters.',
    jobDemandContext: 'Required by 74% of high-paying DevOps & Backend positions.',
    estimatedTotalHours: 18,
    difficulty: 'Advanced',
    xpReward: 500,
    modules: [
      {
        id: 'mod_k1',
        title: '1. Kubernetes Core Primitives',
        description: 'Master Pods, Deployments, ReplicaSets, Services (ClusterIP, NodePort, LoadBalancer), and Namespaces.',
        durationHours: 4,
        level: 'Beginner',
        topics: ['Control Plane & Worker Nodes', 'Declarative YAML Manifests', 'Service Discovery & CoreDNS', 'Pod Lifecycle'],
        practiceProject: {
          title: 'Deploying a Resilient 3-Tier Application on Minikube',
          description: 'Run web, backend, and redis pods with readiness and liveness probes.',
          deliverable: 'Validated Kubernetes YAML manifest bundle.'
        },
        resources: [
          { title: 'Kubernetes Official Interactive Tutorial', type: 'Interactive Sandbox', url: 'https://kubernetes.io/docs/tutorials/', isFree: true, provider: 'CNCF' }
        ],
        completed: false
      },
      {
        id: 'mod_k2',
        title: '2. Ingress Controllers, ConfigMaps & Secrets',
        description: 'Route external traffic with NGINX Ingress and manage secure configuration decoupling.',
        durationHours: 5,
        level: 'Intermediate',
        topics: ['Ingress rules & SSL/TLS termination', 'ConfigMap volume mounts', 'Sealed Secrets & External Secret Operators', 'Resource requests and limits'],
        practiceProject: {
          title: 'Secure Ingress with Cert-Manager and Auto-TLS',
          description: 'Configure automated HTTPS certificate provisioning for microservices.',
          deliverable: 'Production-ready Ingress and Secret manifests.'
        },
        resources: [
          { title: 'Kubernetes Ingress Patterns', type: 'Documentation', url: 'https://kubernetes.io/docs/concepts/services-networking/ingress/', isFree: true, provider: 'Kubernetes Docs' }
        ],
        completed: false
      }
    ]
  }
];

// Career Roadmap
export const DEFAULT_CAREER_ROADMAP: CareerRoadmap = {
  targetCareerTrack: 'AI & Full-Stack Engineering Leadership Track',
  estimatedYearsToPinnacle: 8,
  stages: [
    {
      stageNumber: 1,
      roleTitle: 'Junior AI / Software Engineer',
      experienceRequired: '0 - 2 Years',
      averageSalaryLpa: '₹14 - ₹22 LPA',
      description: 'Focus on shipping reliable features, building clean API endpoints, implementing RAG pipelines, and writing solid test suites.',
      coreSkillsNeeded: ['Python', 'React', 'SQL', 'FastAPI', 'PyTorch', 'Git'],
      userCurrentSkillMatch: 88,
      recommendedCertifications: ['AWS Certified Cloud Practitioner', 'DeepLearning.AI Specialization'],
      keyMilestoneProjects: ['Full-stack RAG Assistant', 'Automated CI/CD Container Pipeline']
    },
    {
      stageNumber: 2,
      roleTitle: 'Software Engineer II (Mid-Level)',
      experienceRequired: '2 - 4 Years',
      averageSalaryLpa: '₹22 - ₹38 LPA',
      description: 'Take ownership of complete service modules, optimize database bottlenecks, fine-tune domain models, and mentor interns.',
      coreSkillsNeeded: ['System Design', 'Docker', 'Kubernetes', 'Microservices', 'Redis', 'MLOps'],
      userCurrentSkillMatch: 64,
      recommendedCertifications: ['AWS Solutions Architect Associate', 'CKAD (Certified Kubernetes Application Developer)'],
      keyMilestoneProjects: ['Zero-Downtime Microservice Migration', 'Distributed Cache System with 10k QPS']
    },
    {
      stageNumber: 3,
      roleTitle: 'Senior AI & Systems Engineer',
      experienceRequired: '4 - 7 Years',
      averageSalaryLpa: '₹38 - ₹65 LPA',
      description: 'Lead technical design docs (RFCs), architect multi-region distributed systems, drive generative AI infrastructure, and set engineering standards.',
      coreSkillsNeeded: ['Distributed Systems', 'Advanced System Design', 'vLLM / TensorRT', 'Kafka', 'Cloud Architecture'],
      userCurrentSkillMatch: 45,
      recommendedCertifications: ['AWS Solutions Architect Professional', 'Google Cloud Certified Professional Cloud Architect'],
      keyMilestoneProjects: ['Multi-region High Availability Event Stream', 'Proprietary Fine-Tuned LLM Cluster']
    },
    {
      stageNumber: 4,
      roleTitle: 'Staff Engineer / Technical Lead / AI Architect',
      experienceRequired: '7+ Years',
      averageSalaryLpa: '₹65 - ₹1.2 Cr+ LPA',
      description: 'Define cross-org engineering strategy, influence executive technology roadmap, patent key innovations, and build high-performance engineering orgs.',
      coreSkillsNeeded: ['Engineering Strategy', 'Domain Mastery', 'Executive Communication', 'Org-wide Architecture'],
      userCurrentSkillMatch: 30,
      recommendedCertifications: ['Enterprise Architecture Master', 'Fellowship / Technical Whitepapers'],
      keyMilestoneProjects: ['Next-Gen Core AI Operating Platform', 'Company-wide Zero-Trust & Microservices Overhaul']
    }
  ],
  alternativeBranches: [
    {
      branchTitle: 'Applied AI Researcher & Scientist Track',
      transitionEase: 'Moderate',
      pivotSkillsNeeded: ['Mathematics (Linear Algebra, Calculus, Probability)', 'Theoretical Deep Learning', 'PyTorch internals', 'Academic Publishing']
    },
    {
      branchTitle: 'Cloud Platform & SRE Track',
      transitionEase: 'Easy',
      pivotSkillsNeeded: ['Terraform', 'Kubernetes Operator Pattern', 'Go / Rust', 'Linux Kernel & eBPF']
    },
    {
      branchTitle: 'Technical Product Management (AI PM) Track',
      transitionEase: 'Moderate',
      pivotSkillsNeeded: ['Product Discovery', 'User Metrics & A/B Testing', 'Stakeholder Management', 'AI Strategy']
    }
  ]
};

// Market Trends Dataset
export const MARKET_TRENDS_DATA: MarketTrendsData = {
  mostDemandedSkills: [
    { skill: 'Python', demandIndex: 96, growthYoy: 28, avgSalaryLpa: 18.5, category: 'Language' },
    { skill: 'Large Language Models (LLMs)', demandIndex: 94, growthYoy: 145, avgSalaryLpa: 24.2, category: 'AI & Data' },
    { skill: 'React / Next.js', demandIndex: 91, growthYoy: 22, avgSalaryLpa: 16.8, category: 'Frontend' },
    { skill: 'Docker & Kubernetes', demandIndex: 88, growthYoy: 42, avgSalaryLpa: 21.0, category: 'Cloud & DevOps' },
    { skill: 'PyTorch', demandIndex: 87, growthYoy: 68, avgSalaryLpa: 22.5, category: 'AI & Data' },
    { skill: 'TypeScript', demandIndex: 85, growthYoy: 35, avgSalaryLpa: 17.5, category: 'Language' },
    { skill: 'PostgreSQL & SQL', demandIndex: 84, growthYoy: 18, avgSalaryLpa: 16.0, category: 'Databases' },
    { skill: 'AWS / Cloud', demandIndex: 82, growthYoy: 25, avgSalaryLpa: 19.5, category: 'Cloud & DevOps' },
    { skill: 'Kafka & Spark', demandIndex: 78, growthYoy: 31, avgSalaryLpa: 20.8, category: 'Data Engineering' }
  ],
  fastestGrowingRoles: [
    { role: 'AI / LLM Engineer', openingsCount: 3420, growthPercent: 124, avgExperienceYears: 1.5 },
    { role: 'Platform & DevOps Engineer', openingsCount: 2890, growthPercent: 48, avgExperienceYears: 2.0 },
    { role: 'Full Stack Engineer', openingsCount: 5120, growthPercent: 32, avgExperienceYears: 1.2 },
    { role: 'Data Engineer', openingsCount: 2450, growthPercent: 38, avgExperienceYears: 1.8 },
    { role: 'Cybersecurity Analyst', openingsCount: 1780, growthPercent: 44, avgExperienceYears: 2.0 },
    { role: 'Product Designer (UI/UX)', openingsCount: 1420, growthPercent: 26, avgExperienceYears: 1.5 }
  ],
  hiringLocations: [
    { city: 'Bangalore', jobCount: 4850, averageLpa: 21.4, remoteFriendlyRatio: 0.45 },
    { city: 'Hyderabad', jobCount: 2980, averageLpa: 19.2, remoteFriendlyRatio: 0.40 },
    { city: 'Gurgaon / NCR', jobCount: 2640, averageLpa: 18.8, remoteFriendlyRatio: 0.38 },
    { city: 'Pune', jobCount: 2150, averageLpa: 16.5, remoteFriendlyRatio: 0.42 },
    { city: 'Mumbai', jobCount: 1940, averageLpa: 17.8, remoteFriendlyRatio: 0.35 },
    { city: 'Remote (Pan India / Global)', jobCount: 3820, averageLpa: 22.8, remoteFriendlyRatio: 1.0 }
  ],
  workModeDistribution: [
    { name: 'Hybrid (2-3 days office)', value: 48, percentage: 48 },
    { name: 'Fully Remote', value: 34, percentage: 34 },
    { name: 'On-site', value: 18, percentage: 18 }
  ],
  salaryDistributionBands: [
    { band: '₹6 - ₹10 LPA', jobsCount: 180, internshipsCount: 320 },
    { band: '₹10 - ₹16 LPA', jobsCount: 420, internshipsCount: 110 },
    { band: '₹16 - ₹24 LPA', jobsCount: 580, internshipsCount: 25 },
    { band: '₹24 - ₹35 LPA', jobsCount: 340, internshipsCount: 0 },
    { band: '₹35+ LPA', jobsCount: 190, internshipsCount: 0 }
  ],
  internshipStipendAverages: [
    { domain: 'AI & Deep Learning', avgMonthlyInr: 62000, maxMonthlyInr: 125000 },
    { domain: 'Cloud & Infrastructure', avgMonthlyInr: 54000, maxMonthlyInr: 100000 },
    { domain: 'Full Stack Web Dev', avgMonthlyInr: 48000, maxMonthlyInr: 90000 },
    { domain: 'Data Science & BI', avgMonthlyInr: 45000, maxMonthlyInr: 85000 },
    { domain: 'Mobile App Dev', avgMonthlyInr: 40000, maxMonthlyInr: 75000 },
    { domain: 'UI/UX Design', avgMonthlyInr: 38000, maxMonthlyInr: 70000 }
  ]
};

// Realistic Interview Simulator Questions
export const INTERVIEW_QUESTIONS_DATABASE: Record<string, InterviewQuestion[]> = {
  technical: [
    {
      id: 'q_t1',
      question: 'Can you explain the difference between fine-tuning a Large Language Model and using Retrieval-Augmented Generation (RAG)? When would you choose one over the other?',
      category: 'Technical',
      difficulty: 'Medium',
      expectedKeyConcepts: [
        'RAG retrieves dynamic/private external context via vector search without altering model weights',
        'Fine-tuning updates weights to learn specific syntax, style, or task-specific representations',
        'RAG handles frequent factual updates and hallucination mitigation with lower compute cost',
        'Fine-tuning is better for specialized jargon, custom output formats, or edge domain behaviors'
      ],
      sampleStrongAnswer: 'RAG and Fine-tuning solve complementary problems. RAG connects a frozen LLM to external knowledge bases via embedding vector stores like Qdrant or Pinecone. It is ideal when information changes frequently, auditability/citations are needed, and hallucination reduction is critical. Fine-tuning alters internal model weights via techniques like LoRA/QLoRA to learn novel vocabulary, specialized coding formats, or distinct tone. In production, a hybrid approach works best: fine-tuning for domain style and RAG for dynamic factual retrieval.',
      hints: ['Think about data freshness, hallucinations, GPU cost, and citation tracking.']
    },
    {
      id: 'q_t2',
      question: 'How do React 18 Concurrent Features and the `useTransition` / `useDeferredValue` hooks help optimize perceived frontend performance?',
      category: 'Technical',
      difficulty: 'Medium',
      expectedKeyConcepts: [
        'Concurrent React allows rendering to be interruptible rather than blocking the main thread',
        '`useTransition` marks state updates as non-urgent transitions so urgent user typing/clicks respond immediately',
        '`useDeferredValue` defers updating secondary UI parts until higher priority work finishes'
      ],
      sampleStrongAnswer: 'In traditional React, rendering is synchronous and blocking. If a large list or chart recalculation triggers, the main thread freezes, dropping frames on user typing. React 18 introduced interruptible concurrent rendering. By wrapping state changes inside `useTransition`, we mark them as low-priority transitions. If a user types during the background render, React pauses the transition, processes the keystroke instantly, and then resumes rendering the transition.',
      hints: ['Contrast synchronous blocking renders with interruptible background updates.']
    },
    {
      id: 'q_t3',
      question: 'What happens under the hood when a database executes a query on an indexed column vs an unindexed column? When can indexes hurt performance?',
      category: 'Technical',
      difficulty: 'Medium',
      expectedKeyConcepts: [
        'Unindexed queries require a full sequential table scan (O(N)) inspecting every disk page',
        'B-Tree indexes provide O(log N) lookup traversing balanced tree nodes',
        'Indexes introduce write overhead on INSERT, UPDATE, and DELETE operations',
        'Indexes consume additional memory and disk space'
      ],
      sampleStrongAnswer: 'Without an index, the database engine must perform a sequential scan, loading every disk page into memory to check WHERE clauses. With a B-Tree index, it performs logarithmic tree traversal O(log N) directly to the pointer block. However, indexes are not free: every write operation requires updating the B-tree structure, causing write amplification, lock contention on heavy writes, and higher RAM consumption.',
      hints: ['Discuss B-Tree structures, Sequential Scans, and write amplification during INSERTs.']
    }
  ],
  behavioral: [
    {
      id: 'q_b1',
      question: 'Tell me about a time you encountered a severe technical bug or roadblock during a project. How did you diagnose it, and what was the outcome?',
      category: 'Behavioral',
      difficulty: 'Medium',
      expectedKeyConcepts: [
        'STAR methodology (Situation, Task, Action, Result)',
        'Systematic root cause analysis using logs/profiling rather than random guesses',
        'Effective communication with team/stakeholders',
        'Long-term prevention (adding automated tests, monitoring)'
      ],
      sampleStrongAnswer: 'During our hackathon project, our API latency spiked from 100ms to 4.5 seconds under load. Using distributed tracing, I identified an N+1 query problem inside an async loop. I refactored the query to batch fetch records using PostgreSQL IN clause and added an index on the foreign key. This dropped latency back to 85ms and allowed our team to win 1st place. Afterwards, I added query count assertion tests to prevent regression.',
      hints: ['Use the STAR framework: Situation, Task, Action, and measurable Result.']
    },
    {
      id: 'q_b2',
      question: 'Describe a situation where you had to learn a completely new framework or technology on a tight deadline. What was your strategy?',
      category: 'Behavioral',
      difficulty: 'Easy',
      expectedKeyConcepts: [
        'Self-directed learning strategy',
        'Building minimal proof-of-concepts before full implementation',
        'Consulting official documentation and community standards',
        'Delivering on time with documented code'
      ],
      sampleStrongAnswer: 'When starting my internship, our team decided to use FastAPI and Docker, which I had never used in production. Instead of getting overwhelmed by multi-hour tutorials, I read the official FastAPI docs, built a standalone 30-line prototype with SQLite within 24 hours, and then scaled it up. By day 4, I successfully submitted my first containerized PR that passed all CI checks.',
      hints: ['Highlight practical learning through proof-of-concepts and documentation over passive watching.']
    }
  ]
};

// Initial Sample Application Tracker Items
export const INITIAL_APPLICATION_TRACKER: ApplicationTrackerItem[] = [
  {
    id: 'app_001',
    jobId: 'job_001',
    jobTitle: 'Associate AI Engineer',
    company: 'Zomato',
    location: 'Bangalore (Hybrid)',
    workMode: 'Hybrid',
    salaryMinLpa: 14,
    salaryMaxLpa: 22,
    type: 'job',
    appliedDate: '2026-02-12',
    status: 'Interview',
    interviewDate: '2026-02-26 at 3:00 PM IST',
    notes: 'Cleared technical screening test. Next round is 45-min AI System Design with Engineering Lead.',
    contactPerson: 'Neha Kapoor (Senior Talent Partner)'
  },
  {
    id: 'app_002',
    jobId: 'job_003',
    jobTitle: 'Full Stack Software Engineer',
    company: 'Razorpay',
    location: 'Bangalore (Remote)',
    workMode: 'Remote',
    salaryMinLpa: 13,
    salaryMaxLpa: 20,
    type: 'job',
    appliedDate: '2026-02-15',
    status: 'Assessment',
    followUpDate: '2026-02-25',
    notes: 'Submitted 3-day take home assignment on distributed rate limiting.'
  },
  {
    id: 'app_003',
    jobId: 'int_001',
    jobTitle: 'AI Research & Engineering Intern',
    company: 'Databricks',
    location: 'Bangalore (Hybrid)',
    workMode: 'Hybrid',
    salaryMinLpa: 7,
    salaryMaxLpa: 8,
    type: 'internship',
    appliedDate: '2026-02-08',
    status: 'Offer',
    notes: 'Received official offer letter! Monthly stipend: ₹85,000 + PPO track. Decision required by March 1st.'
  },
  {
    id: 'app_004',
    jobId: 'job_004',
    jobTitle: 'Frontend Engineer (React / TypeScript)',
    company: 'Atlassian',
    location: 'Remote',
    workMode: 'Remote',
    salaryMinLpa: 11,
    salaryMaxLpa: 18,
    type: 'job',
    appliedDate: '2026-02-18',
    status: 'Applied',
    notes: 'Applied with customized ATS resume tailored for Atlassian design systems.'
  }
];

// Initial Notification Items
export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif_1',
    title: 'High Compatibility Match (94%)',
    message: 'New role matching your profile: Associate AI Engineer at Databricks (₹18 - ₹26 LPA).',
    type: 'job_alert',
    read: false,
    timestamp: '15 mins ago',
    linkTab: 'jobs'
  },
  {
    id: 'notif_2',
    title: 'Interview Upcoming in 3 Days',
    message: 'Round 2 Technical Interview with Zomato scheduled for Feb 26, 3:00 PM.',
    type: 'interview',
    read: false,
    timestamp: '2 hours ago',
    linkTab: 'applications'
  },
  {
    id: 'notif_3',
    title: 'Skill Demand Velocity Alert',
    message: 'PyTorch & LLM Fine-tuning demand grew +45% this quarter across Bangalore & Remote jobs.',
    type: 'skill_shift',
    read: false,
    timestamp: '1 day ago',
    linkTab: 'market'
  },
  {
    id: 'notif_4',
    title: 'Milestone Unlocked: 14-Day Streak! 🔥',
    message: 'You earned +500 Career XP and unlocked the "14-Day Streak" badge.',
    type: 'milestone',
    read: true,
    timestamp: '2 days ago',
    linkTab: 'dashboard'
  }
];

// Convenience Aliases
export const INITIAL_JOBS_AND_INTERNSHIPS = ALL_OPPORTUNITIES;
export const INITIAL_APPLICATIONS = INITIAL_APPLICATION_TRACKER;
export const INITIAL_MENTORS = MENTORS_DATASET;
export const INITIAL_LEARNING_PATHS = LEARNING_PATHS_DATASET;
export const MARKET_TRENDS_SAMPLE = MARKET_TRENDS_DATA;

