-- 1. USERS TABLE
CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. GITHUB REPOSITORIES TABLE
CREATE TABLE github_repositories (
    repository_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    github_repo_id BIGINT UNIQUE NOT NULL,
    repository_name VARCHAR(150) NOT NULL,
    owner_name VARCHAR(150) NOT NULL,
    repository_url TEXT NOT NULL,
    default_branch VARCHAR(100),
    detected_technology VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_repository_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);

-- 3. TUTORIALS TABLE
CREATE TABLE tutorials (
    tutorial_id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    technology VARCHAR(100) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. DEPLOYMENT GUIDES TABLE
CREATE TABLE deployment_guides (
    guide_id SERIAL PRIMARY KEY,
    technology VARCHAR(100) NOT NULL,
    hosting_platform VARCHAR(100) NOT NULL,
    title VARCHAR(200) NOT NULL,
    instructions TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. DEPLOYMENT SESSIONS TABLE
CREATE TABLE deployment_sessions (
    session_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    repository_id INTEGER,
    guide_id INTEGER,
    status VARCHAR(30) DEFAULT 'not_started',
    progress INTEGER DEFAULT 0,
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_session_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_session_repository
        FOREIGN KEY (repository_id)
        REFERENCES github_repositories(repository_id)
        ON DELETE SET NULL,

    CONSTRAINT fk_session_guide
        FOREIGN KEY (guide_id)
        REFERENCES deployment_guides(guide_id)
        ON DELETE SET NULL,

    CONSTRAINT check_progress
        CHECK (progress BETWEEN 0 AND 100),

    CONSTRAINT check_session_status
        CHECK (status IN (
            'not_started',
            'in_progress',
            'completed',
            'failed'
        ))
);

-- 6. TROUBLESHOOTING TABLE
CREATE TABLE troubleshooting (
    issue_id SERIAL PRIMARY KEY,
    technology VARCHAR(100),
    problem_title VARCHAR(200) NOT NULL,
    problem_description TEXT NOT NULL,
    solution TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- INDEXES
CREATE INDEX idx_repositories_user
ON github_repositories(user_id);

CREATE INDEX idx_sessions_user
ON deployment_sessions(user_id);

CREATE INDEX idx_tutorials_technology
ON tutorials(technology);

CREATE INDEX idx_guides_technology
ON deployment_guides(technology);
