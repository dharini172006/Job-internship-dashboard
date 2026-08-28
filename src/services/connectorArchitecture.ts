import { JobRecord, JobType, WorkMode } from '../types';
import { CANONICAL_SKILLS } from '../data/mockDataset';

export interface IngestionLog {
  timestamp: string;
  source: string;
  rawCount: number;
  normalizedCount: number;
  duplicatesFiltered: number;
  status: 'success' | 'warning' | 'error';
  message: string;
}

export interface ConnectorStatus {
  id: string;
  name: string;
  type: 'API' | 'Feed' | 'Webhook' | 'Parser';
  status: 'active' | 'syncing' | 'idle';
  lastSync: string;
  totalIngested: number;
  reliabilityScore: number; // e.g. 99.4%
}

// Canonical Skill Dictionary Synonyms
const SKILL_SYNONYMS: Record<string, string> = {
  'py': 'Python',
  'python3': 'Python',
  'js': 'JavaScript',
  'ecmascript': 'JavaScript',
  'ts': 'TypeScript',
  'reactjs': 'React',
  'react.js': 'React',
  'nextjs': 'Next.js',
  'next.js': 'Next.js',
  'node': 'Node.js',
  'nodejs': 'Node.js',
  'express': 'Node.js',
  'expressjs': 'Node.js',
  'pytorch': 'PyTorch',
  'torch': 'PyTorch',
  'tensorflow': 'TensorFlow',
  'tf': 'TensorFlow',
  'sklearn': 'Scikit-Learn',
  'scikit': 'Scikit-Learn',
  'ml': 'Machine Learning',
  'deep learning': 'Deep Learning',
  'dl': 'Deep Learning',
  'nlp': 'Natural Language Processing',
  'llm': 'Large Language Models (LLMs)',
  'llms': 'Large Language Models (LLMs)',
  'genai': 'Large Language Models (LLMs)',
  'generative ai': 'Large Language Models (LLMs)',
  'k8s': 'Kubernetes',
  'kube': 'Kubernetes',
  'amazon web services': 'AWS',
  'gcp': 'Google Cloud Platform',
  'google cloud': 'Google Cloud Platform',
  'postgres': 'PostgreSQL',
  'psql': 'PostgreSQL',
  'mongo': 'MongoDB',
  'redis cache': 'Redis',
  'rest': 'REST APIs',
  'restful': 'REST APIs',
  'fast api': 'FastAPI',
  'spark': 'Apache Spark',
  'pyspark': 'Apache Spark',
  'ci cd': 'CI/CD',
  'cicd': 'CI/CD',
  'github actions': 'CI/CD',
  'tailwind': 'Tailwind CSS',
  'tailwindcss': 'Tailwind CSS',
  'dsa': 'Data Structures & Algorithms'
};

export class JobDataNormalizer {
  /**
   * Normalizes raw skill text strings into canonical standard taxonomy
   */
  static normalizeSkill(raw: string): string {
    const cleaned = raw.trim().toLowerCase();
    if (SKILL_SYNONYMS[cleaned]) {
      return SKILL_SYNONYMS[cleaned];
    }
    const matchedCanonical = CANONICAL_SKILLS.find(
      s => s.toLowerCase() === cleaned
    );
    if (matchedCanonical) return matchedCanonical;
    // Capitalize words if not found
    return raw.trim().replace(/\b\w/g, c => c.toUpperCase());
  }

  /**
   * Normalizes diverse salary formats into standardized LPA or monthly stipend
   */
  static normalizeSalary(rawSalaryStr: string, isInternship: boolean): { minLpa: number; maxLpa: number; monthlyStipend?: number } {
    const text = rawSalaryStr.toLowerCase();
    if (isInternship) {
      // Look for thousands or k
      const match = text.match(/(\d+)(?:k|,\d{3}|\s*thousand)?/);
      const monthly = match ? (text.includes('k') ? parseInt(match[1]) * 1000 : parseInt(match[1])) : 45000;
      const annualizedLpa = Number(((monthly * 12) / 100000).toFixed(1));
      return { minLpa: annualizedLpa, maxLpa: annualizedLpa, monthlyStipend: monthly };
    }

    // Match LPA ranges e.g. "12-18 LPA" or "15,00,000"
    const lpaMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:-|to)\s*(\d+(?:\.\d+)?)\s*(?:lpa|lakhs|l)/);
    if (lpaMatch) {
      return { minLpa: parseFloat(lpaMatch[1]), maxLpa: parseFloat(lpaMatch[2]) };
    }

    const singleLpa = text.match(/(\d+(?:\.\d+)?)\s*(?:lpa|lakhs|l)/);
    if (singleLpa) {
      const val = parseFloat(singleLpa[1]);
      return { minLpa: val, maxLpa: val + 4 };
    }

    return { minLpa: 12, maxLpa: 18 };
  }

  /**
   * Computes a deterministic hash for deduplication
   */
  static computeDuplicateHash(title: string, company: string, location: string, type: JobType): string {
    const normalized = `${title.toLowerCase().replace(/[^a-z0-9]/g, '')}_${company.toLowerCase().replace(/[^a-z0-9]/g, '')}_${location.toLowerCase().replace(/[^a-z0-9]/g, '')}_${type}`;
    // Simple hash
    let hash = 0;
    for (let i = 0; i < normalized.length; i++) {
      hash = (hash << 5) - hash + normalized.charCodeAt(i);
      hash |= 0;
    }
    return `hash_${Math.abs(hash).toString(16)}`;
  }
}

// Built-in Connectors
export const ACTIVE_CONNECTORS: ConnectorStatus[] = [
  {
    id: 'conn_linkedin',
    name: 'LinkedIn Jobs Feed Adapter',
    type: 'Feed',
    status: 'active',
    lastSync: '10 minutes ago',
    totalIngested: 1420,
    reliabilityScore: 99.8
  },
  {
    id: 'conn_wellfound',
    name: 'Wellfound (AngelList) API Connector',
    type: 'API',
    status: 'active',
    lastSync: '25 minutes ago',
    totalIngested: 890,
    reliabilityScore: 99.2
  },
  {
    id: 'conn_internshala',
    name: 'Internshala RSS Feeder',
    type: 'Feed',
    status: 'active',
    lastSync: '1 hour ago',
    totalIngested: 620,
    reliabilityScore: 98.7
  },
  {
    id: 'conn_greenhouse',
    name: 'Greenhouse & Lever ATS Webhooks',
    type: 'Webhook',
    status: 'active',
    lastSync: 'Just now',
    totalIngested: 2150,
    reliabilityScore: 99.9
  },
  {
    id: 'conn_naukri',
    name: 'Naukri Direct API Pipeline',
    type: 'API',
    status: 'idle',
    lastSync: '3 hours ago',
    totalIngested: 1780,
    reliabilityScore: 98.5
  }
];

export const RECENT_INGESTION_LOGS: IngestionLog[] = [
  {
    timestamp: '10:45 AM',
    source: 'Greenhouse Webhook',
    rawCount: 42,
    normalizedCount: 41,
    duplicatesFiltered: 1,
    status: 'success',
    message: 'Ingested and canonicalized 41 new tech postings from top unicorn partners.'
  },
  {
    timestamp: '09:30 AM',
    source: 'LinkedIn Feed Adapter',
    rawCount: 65,
    normalizedCount: 60,
    duplicatesFiltered: 5,
    status: 'success',
    message: 'Processed 60 new AI & Full-Stack job listings with canonical skill mappings.'
  },
  {
    timestamp: '08:00 AM',
    source: 'Internshala RSS Feeder',
    rawCount: 28,
    normalizedCount: 27,
    duplicatesFiltered: 1,
    status: 'success',
    message: 'Extracted 27 verified high-stipend tech internships.'
  }
];
