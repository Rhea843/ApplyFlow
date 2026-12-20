
-- Required extensions
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Enum types
CREATE TYPE application_status AS ENUM (
    'Applied',
    'Interview',
    'Rejected',
    'Offer'
);

CREATE TYPE interview_status AS ENUM (
    'Scheduled',
    'Completed',
    'Cancelled',
    'Rescheduled'
);

-- Users
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
);

-- Companies
CREATE TABLE companies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    website TEXT,
    location TEXT,
    userid UUID NOT NULL,
    industry TEXT NOT NULL,

    CONSTRAINT companies_userid_fkey
        FOREIGN KEY (userid)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT companies_userid_name_key
        UNIQUE (userid, name),

    CONSTRAINT companies_id_userid_key
        UNIQUE (id, userid),

    CONSTRAINT companies_industry_check
        CHECK (industry IN (
            'Technology',
            'Finance & Banking',
            'Healthcare',
            'Education',
            'Government & Public Sector',
            'Media & Entertainment',
            'Retail & E-commerce',
            'Manufacturing',
            'Telecommunications',
            'Real Estate & Construction',
            'Consulting & Professional Services',
            'Logistics & Transportation',
            'Energy & Utilities',
            'Hospitality & Tourism',
            'Agriculture',
            'Other'
        ))
);

-- Applications
CREATE TABLE applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    userid UUID NOT NULL,
    companyid UUID NOT NULL,
    position TEXT NOT NULL,
    location TEXT NOT NULL,
    dateapplied DATE NOT NULL,
    status application_status NOT NULL,

    CONSTRAINT applications_userid_fkey
        FOREIGN KEY (userid)
        REFERENCES users(id),

    CONSTRAINT applications_company_owner_fkey
        FOREIGN KEY (companyid, userid)
        REFERENCES companies(id, userid)
);

-- Application activities
CREATE TABLE application_activities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    application_id UUID NOT NULL,
    activity_type TEXT NOT NULL,
    description TEXT NOT NULL,
    metadata JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT application_activities_application_id_fkey
        FOREIGN KEY (application_id)
        REFERENCES applications(id)
        ON DELETE CASCADE
);

-- Interviews
CREATE TABLE interviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    application_id UUID NOT NULL,
    interview_date DATE NOT NULL,
    interview_time TIME NOT NULL,
    timezone TEXT NOT NULL,
    interview_type TEXT NOT NULL,
    status interview_status NOT NULL DEFAULT 'Scheduled',
    location TEXT,
    meeting_link TEXT,
    notes TEXT,
    rescheduled_from_interview_id UUID,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT interviews_application_id_fkey
        FOREIGN KEY (application_id)
        REFERENCES applications(id)
        ON DELETE CASCADE,

    CONSTRAINT interviews_rescheduled_from_interview_id_fkey
        FOREIGN KEY (rescheduled_from_interview_id)
        REFERENCES interviews(id)
        ON DELETE SET NULL,

    CONSTRAINT interviews_check
        CHECK (
            rescheduled_from_interview_id IS NULL
            OR rescheduled_from_interview_id <> id
        )
);

-- Additional indexes
CREATE INDEX idx_application_activities_application_created
    ON application_activities (application_id, created_at DESC);

CREATE INDEX idx_companies_name_trgm
    ON companies USING GIN (name gin_trgm_ops);
