export interface DbTableColumn {
  name: string;
  type: string;
  isPrimary?: boolean;
  isForeign?: boolean;
  foreignRef?: string;
  isNullable?: boolean;
  description: string;
}

export interface DbTable {
  name: string;
  description: string;
  columns: DbTableColumn[];
  indexes: string[];
}

export const DATABASE_SCHEMA_TABLES: DbTable[] = [
  {
    name: 'users',
    description: 'Core user identity and authentication credentials',
    columns: [
      { name: 'id', type: 'UUID', isPrimary: true, description: 'Unique user identifier' },
      { name: 'email', type: 'VARCHAR(255)', isNullable: false, description: 'Unique email address' },
      { name: 'password_hash', type: 'VARCHAR(255)', isNullable: true, description: 'Bcrypt hashed password' },
      { name: 'role', type: 'VARCHAR(50)', isNullable: false, description: 'User role (candidate, mentor, admin)' },
      { name: 'created_at', type: 'TIMESTAMPTZ', isNullable: false, description: 'Account creation timestamp' },
      { name: 'updated_at', type: 'TIMESTAMPTZ', isNullable: false, description: 'Last profile update timestamp' }
    ],
    indexes: ['CREATE UNIQUE INDEX idx_users_email ON users(email);']
  },
  {
    name: 'user_profiles',
    description: 'Detailed candidate profile, educational history, preferences & readiness',
    columns: [
      { name: 'id', type: 'UUID', isPrimary: true, description: 'Profile ID' },
      { name: 'user_id', type: 'UUID', isForeign: true, foreignRef: 'users(id)', description: 'Associated user' },
      { name: 'full_name', type: 'VARCHAR(255)', isNullable: false, description: 'Candidate name' },
      { name: 'headline', type: 'TEXT', description: 'Professional headline / bio' },
      { name: 'graduation_year', type: 'INTEGER', description: 'Expected or past graduation year' },
      { name: 'degree', type: 'VARCHAR(100)', description: 'Degree level (B.Tech, M.S, etc.)' },
      { name: 'branch', type: 'VARCHAR(150)', description: 'Specialization / Major' },
      { name: 'readiness_score', type: 'NUMERIC(5,2)', description: 'Calculated career readiness percentage (0-100)' },
      { name: 'career_xp', type: 'INTEGER', description: 'Accumulated gamification XP' },
      { name: 'streak_days', type: 'INTEGER', description: 'Continuous daily learning streak' },
      { name: 'preferences_json', type: 'JSONB', description: 'Roles, locations, work modes, and expected salaries' }
    ],
    indexes: [
      'CREATE INDEX idx_user_profiles_user ON user_profiles(user_id);',
      'CREATE INDEX idx_user_profiles_readiness ON user_profiles(readiness_score DESC);'
    ]
  },
  {
    name: 'skills',
    description: 'Canonical skill taxonomy and categorization engine',
    columns: [
      { name: 'id', type: 'UUID', isPrimary: true, description: 'Canonical skill identifier' },
      { name: 'canonical_name', type: 'VARCHAR(100)', isNullable: false, description: 'Standardized skill title (e.g. Python, Docker)' },
      { name: 'category', type: 'VARCHAR(100)', isNullable: false, description: 'Domain category (AI, Frontend, Cloud)' },
      { name: 'market_demand_index', type: 'NUMERIC(5,2)', description: 'Aggregated real-time market demand velocity' }
    ],
    indexes: ['CREATE UNIQUE INDEX idx_skills_name ON skills(canonical_name);']
  },
  {
    name: 'user_skills',
    description: 'Many-to-many relationship mapping candidate skill proficiencies',
    columns: [
      { name: 'user_id', type: 'UUID', isForeign: true, foreignRef: 'users(id)', description: 'User ID' },
      { name: 'skill_id', type: 'UUID', isForeign: true, foreignRef: 'skills(id)', description: 'Skill ID' },
      { name: 'proficiency_level', type: 'INTEGER', description: 'Proficiency rating (0-100)' },
      { name: 'verified_via_assessment', type: 'BOOLEAN', description: 'Whether score was validated by AI simulator' }
    ],
    indexes: ['CREATE UNIQUE INDEX idx_user_skills_pk ON user_skills(user_id, skill_id);']
  },
  {
    name: 'jobs',
    description: 'Normalized job & internship postings ingested across sources',
    columns: [
      { name: 'id', type: 'UUID', isPrimary: true, description: 'Job posting identifier' },
      { name: 'title', type: 'VARCHAR(255)', isNullable: false, description: 'Job title' },
      { name: 'company_name', type: 'VARCHAR(255)', isNullable: false, description: 'Company name' },
      { name: 'posting_type', type: 'VARCHAR(50)', isNullable: false, description: 'Type: job or internship' },
      { name: 'work_mode', type: 'VARCHAR(50)', description: 'Remote, Hybrid, or On-site' },
      { name: 'location', type: 'VARCHAR(255)', description: 'City/Region or Remote' },
      { name: 'salary_min_lpa', type: 'NUMERIC(6,2)', description: 'Minimum annual salary in Lakhs INR' },
      { name: 'salary_max_lpa', type: 'NUMERIC(6,2)', description: 'Maximum annual salary in Lakhs INR' },
      { name: 'stipend_monthly_inr', type: 'NUMERIC(10,2)', description: 'Monthly internship stipend' },
      { name: 'normalized_annual_lpa', type: 'NUMERIC(6,2)', description: 'Normalized standardized annual compensation' },
      { name: 'experience_years_min', type: 'INTEGER', description: 'Minimum required years' },
      { name: 'happiness_score', type: 'NUMERIC(4,2)', description: 'Predicted job satisfaction rating (1-10)' },
      { name: 'source_platform', type: 'VARCHAR(100)', description: 'Ingestion connector origin' },
      { name: 'source_url', type: 'TEXT', description: 'Direct application link' },
      { name: 'duplicate_hash', type: 'VARCHAR(64)', description: 'Hash for deduplication' },
      { name: 'is_active', type: 'BOOLEAN', description: 'Whether posting is currently active' }
    ],
    indexes: [
      'CREATE INDEX idx_jobs_type_mode ON jobs(posting_type, work_mode);',
      'CREATE INDEX idx_jobs_salary ON jobs(normalized_annual_lpa DESC);',
      'CREATE INDEX idx_jobs_dedup ON jobs(duplicate_hash);'
    ]
  },
  {
    name: 'job_skills',
    description: 'Required & preferred canonical skills for each job posting',
    columns: [
      { name: 'job_id', type: 'UUID', isForeign: true, foreignRef: 'jobs(id)', description: 'Job ID' },
      { name: 'skill_id', type: 'UUID', isForeign: true, foreignRef: 'skills(id)', description: 'Skill ID' },
      { name: 'is_required', type: 'BOOLEAN', description: 'True for mandatory, False for preferred' },
      { name: 'weight', type: 'NUMERIC(4,2)', description: 'Skill importance weighting in match algorithm' }
    ],
    indexes: ['CREATE INDEX idx_job_skills_mapping ON job_skills(job_id, skill_id);']
  },
  {
    name: 'applications',
    description: 'End-to-end recruitment application tracker funnel',
    columns: [
      { name: 'id', type: 'UUID', isPrimary: true, description: 'Application tracker ID' },
      { name: 'user_id', type: 'UUID', isForeign: true, foreignRef: 'users(id)', description: 'User ID' },
      { name: 'job_id', type: 'UUID', isForeign: true, foreignRef: 'jobs(id)', description: 'Referenced Job ID' },
      { name: 'status', type: 'VARCHAR(50)', isNullable: false, description: 'Saved, Applied, Assessment, Interview, Offer, Rejected' },
      { name: 'applied_at', type: 'TIMESTAMPTZ', description: 'Date applied' },
      { name: 'interview_date', type: 'TIMESTAMPTZ', description: 'Scheduled interview timestamp' },
      { name: 'notes', type: 'TEXT', description: 'Personal candidate notes & interview tips' }
    ],
    indexes: ['CREATE INDEX idx_applications_user_status ON applications(user_id, status);']
  },
  {
    name: 'interview_sessions',
    description: 'AI interview simulator recordings, transcript evaluations and scores',
    columns: [
      { name: 'id', type: 'UUID', isPrimary: true, description: 'Interview session ID' },
      { name: 'user_id', type: 'UUID', isForeign: true, foreignRef: 'users(id)', description: 'User ID' },
      { name: 'interview_mode', type: 'VARCHAR(50)', description: 'Technical, Behavioral, HR, Role-specific' },
      { name: 'target_role', type: 'VARCHAR(255)', description: 'Target job title' },
      { name: 'overall_score', type: 'NUMERIC(5,2)', description: 'Composite interview score (0-100)' },
      { name: 'technical_score', type: 'NUMERIC(5,2)', description: 'Technical accuracy rating' },
      { name: 'communication_score', type: 'NUMERIC(5,2)', description: 'Clarity and articulation score' },
      { name: 'confidence_score', type: 'NUMERIC(5,2)', description: 'Confidence indicator' },
      { name: 'transcript_evaluation_json', type: 'JSONB', description: 'Full question/answer transcripts with Gemini feedback' }
    ],
    indexes: ['CREATE INDEX idx_interviews_user ON interview_sessions(user_id);']
  },
  {
    name: 'mentors',
    description: 'Verified industry leaders, availability slots, and ratings',
    columns: [
      { name: 'id', type: 'UUID', isPrimary: true, description: 'Mentor ID' },
      { name: 'full_name', type: 'VARCHAR(255)', isNullable: false, description: 'Mentor name' },
      { name: 'role_title', type: 'VARCHAR(255)', description: 'Current role' },
      { name: 'company', type: 'VARCHAR(255)', description: 'Current company' },
      { name: 'experience_years', type: 'INTEGER', description: 'Years of industry experience' },
      { name: 'rating', type: 'NUMERIC(3,2)', description: 'Average rating (0-5)' },
      { name: 'expertise_json', type: 'JSONB', description: 'Array of core expertise skills' }
    ],
    indexes: ['CREATE INDEX idx_mentors_rating ON mentors(rating DESC);']
  }
];

export const POSTGRESQL_DDL_SCRIPT = `
-- AI Career Intelligence & Job Discovery Platform PostgreSQL DDL
-- Production Relational Schema

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255),
    role VARCHAR(50) NOT NULL DEFAULT 'candidate',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. User Profiles Table
CREATE TABLE user_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    full_name VARCHAR(255) NOT NULL,
    headline TEXT,
    graduation_year INTEGER,
    degree VARCHAR(100),
    branch VARCHAR(150),
    readiness_score NUMERIC(5,2) DEFAULT 0.0,
    career_xp INTEGER DEFAULT 0,
    streak_days INTEGER DEFAULT 0,
    preferences_json JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Skills Table
CREATE TABLE skills (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    canonical_name VARCHAR(100) UNIQUE NOT NULL,
    category VARCHAR(100) NOT NULL,
    market_demand_index NUMERIC(5,2) DEFAULT 50.0
);

-- 4. User Skills (Many-to-Many)
CREATE TABLE user_skills (
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    skill_id UUID NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
    proficiency_level INTEGER NOT NULL CHECK (proficiency_level BETWEEN 0 AND 100),
    verified_via_assessment BOOLEAN DEFAULT FALSE,
    PRIMARY KEY (user_id, skill_id)
);

-- 5. Jobs & Internships Table
CREATE TABLE jobs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    posting_type VARCHAR(50) NOT NULL CHECK (posting_type IN ('job', 'internship')),
    work_mode VARCHAR(50) NOT NULL CHECK (work_mode IN ('Remote', 'Hybrid', 'On-site')),
    location VARCHAR(255) NOT NULL,
    salary_min_lpa NUMERIC(6,2),
    salary_max_lpa NUMERIC(6,2),
    stipend_monthly_inr NUMERIC(10,2),
    normalized_annual_lpa NUMERIC(6,2) NOT NULL,
    experience_years_min INTEGER DEFAULT 0,
    happiness_score NUMERIC(4,2) DEFAULT 8.0,
    happiness_breakdown_json JSONB DEFAULT '{}'::jsonb,
    source_platform VARCHAR(100) NOT NULL,
    source_url TEXT NOT NULL,
    duplicate_hash VARCHAR(64) UNIQUE,
    is_active BOOLEAN DEFAULT TRUE,
    posted_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Job Skills Mapping
CREATE TABLE job_skills (
    job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
    skill_id UUID NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
    is_required BOOLEAN DEFAULT TRUE,
    weight NUMERIC(4,2) DEFAULT 1.0,
    PRIMARY KEY (job_id, skill_id)
);

-- 7. Application Funnel Tracker
CREATE TABLE applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
    status VARCHAR(50) NOT NULL CHECK (status IN ('Saved', 'Applied', 'Assessment', 'Interview', 'Offer', 'Rejected')),
    applied_at TIMESTAMPTZ DEFAULT NOW(),
    interview_date TIMESTAMPTZ,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. AI Interview Simulation Sessions
CREATE TABLE interview_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    interview_mode VARCHAR(50) NOT NULL,
    target_role VARCHAR(255) NOT NULL,
    overall_score NUMERIC(5,2) NOT NULL,
    technical_score NUMERIC(5,2) NOT NULL,
    communication_score NUMERIC(5,2) NOT NULL,
    confidence_score NUMERIC(5,2) NOT NULL,
    transcript_evaluation_json JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for lightning fast queries
CREATE INDEX idx_user_profiles_user ON user_profiles(user_id);
CREATE INDEX idx_jobs_type_mode ON jobs(posting_type, work_mode);
CREATE INDEX idx_jobs_salary ON jobs(normalized_annual_lpa DESC);
CREATE INDEX idx_applications_user_status ON applications(user_id, status);
CREATE INDEX idx_interviews_user ON interview_sessions(user_id);
`;
