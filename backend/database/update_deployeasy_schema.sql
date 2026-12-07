-- 1. ADD USER ROLES
ALTER TABLE users
ADD COLUMN IF NOT EXISTS role VARCHAR(20) NOT NULL DEFAULT 'customer';

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_constraint
        WHERE conname = 'check_user_role'
    ) THEN
        ALTER TABLE users
        ADD CONSTRAINT check_user_role
        CHECK (role IN ('admin', 'customer'));
    END IF;
END $$;


-- 2. IMPROVE TUTORIAL MANAGEMENT
ALTER TABLE tutorials
ADD COLUMN IF NOT EXISTS is_published BOOLEAN NOT NULL DEFAULT TRUE;

ALTER TABLE tutorials
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;


-- 3. CREATE PROJECT SUBMISSIONS TABLE
CREATE TABLE IF NOT EXISTS project_submissions (
    project_id SERIAL PRIMARY KEY,

    user_id INTEGER NOT NULL,

    admin_id INTEGER,

    project_name VARCHAR(200) NOT NULL,

    project_description TEXT,

    project_type VARCHAR(30) NOT NULL,

    technologies TEXT NOT NULL,

    git_initialized BOOLEAN NOT NULL DEFAULT FALSE,

    github_username VARCHAR(150),

    github_repository_url TEXT,

    frontend_zip_path TEXT,

    backend_zip_path TEXT,

    admin_status VARCHAR(30) NOT NULL DEFAULT 'pending',

    admin_notes TEXT,

    customer_feedback TEXT,

    hosted_url TEXT,

    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    completed_at TIMESTAMP,

    CONSTRAINT fk_project_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_project_admin
        FOREIGN KEY (admin_id)
        REFERENCES users(user_id)
        ON DELETE SET NULL,

    CONSTRAINT check_project_type
        CHECK (
            project_type IN ('website', 'application', 'both')
        ),

    CONSTRAINT check_admin_status
        CHECK (
            admin_status IN (
                'pending',
                'received',
                'processing',
                'hosted',
                'rejected'
            )
        ),

    CONSTRAINT check_project_upload
        CHECK (
            frontend_zip_path IS NOT NULL
            OR backend_zip_path IS NOT NULL
        ),

    CONSTRAINT check_git_information
        CHECK (
            git_initialized = TRUE
            OR (
                github_username IS NULL
                AND github_repository_url IS NULL
            )
        )
);


-- 4. CREATE PROJECT INDEXES
CREATE INDEX IF NOT EXISTS idx_projects_user
ON project_submissions(user_id);

CREATE INDEX IF NOT EXISTS idx_projects_status
ON project_submissions(admin_status);

CREATE INDEX IF NOT EXISTS idx_projects_admin
ON project_submissions(admin_id);


-- 5. VERIFY TUTORIAL INDEX
CREATE INDEX IF NOT EXISTS idx_tutorials_published
ON tutorials(is_published);
