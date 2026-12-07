-- DEPLOYEASY INITIAL DATA

-- TUTORIALS
INSERT INTO tutorials
(title, description, technology, content)
VALUES
(
    'Introduction to GitHub',
    'Learn how to manage and share source code using GitHub.',
    'Git',
    'Create a GitHub account, create a repository, commit your code and push your local project to GitHub.'
),
(
    'Introduction to React Deployment',
    'Understand the preparation required before deploying a React application.',
    'React',
    'Install dependencies, configure environment variables, run npm run build and prepare the generated dist folder for hosting.'
),
(
    'Introduction to Node.js Deployment',
    'Learn the basic requirements for deploying a Node.js application.',
    'Node.js',
    'Configure the application port using process.env.PORT, define a start script and prepare environment variables.'
);

-- DEPLOYMENT GUIDES
INSERT INTO deployment_guides
(technology, hosting_platform, title, instructions)
VALUES
(
    'React',
    'Vercel',
    'Deploying a React Application',
    'Connect your GitHub repository to Vercel, configure the build command as npm run build, set the output directory to dist and deploy.'
),
(
    'Node.js',
    'Render',
    'Deploying a Node.js Application',
    'Connect your GitHub repository to Render, select the Node.js runtime, configure the build and start commands, set environment variables and deploy.'
),
(
    'React',
    'Netlify',
    'Deploying a React Application',
    'Connect your GitHub repository to Netlify, configure npm run build as the build command and dist as the publish directory.'
);

-- TROUBLESHOOTING
INSERT INTO troubleshooting
(technology, problem_title, problem_description, solution)
VALUES
(
    'React',
    'Build command failed',
    'The React application fails when running its production build.',
    'Check package.json, install dependencies using npm install and inspect the terminal output for missing packages or syntax errors.'
),
(
    'Node.js',
    'Application fails to start',
    'The hosting platform cannot start the Node.js application.',
    'Verify the start script in package.json and ensure the server listens on process.env.PORT.'
),
(
    'Git',
    'Repository connection failed',
    'The application cannot access the selected GitHub repository.',
    'Check the repository URL, repository visibility and GitHub authentication permissions.'
);
