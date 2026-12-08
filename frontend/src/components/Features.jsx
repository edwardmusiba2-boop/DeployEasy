
import '../styles/Features.css';

const features = [
    {
        number: '01',
        icon: '▤',
        title: 'Practical Deployment Tutorials',
        description:
            'Learn how to deploy your applications using step-by-step tutorials covering different technologies, tools and hosting platforms.',
        link: 'Explore tutorials',
        href: '#tutorials'
    },
    {
        number: '02',
        icon: '⇧',
        title: 'Project Deployment Assistance',
        description:
            'Having trouble hosting your application? Submit your project files and let our administrator assist you with the deployment process.',
        link: 'Get assistance',
        href: '#get-started'
    },
    {
        number: '03',
        icon: '◎',
        title: 'Track Your Projects',
        description:
            'Keep track of your submitted projects, view administrator feedback and access your hosted application link once deployment is complete.',
        link: 'View project tracking',
        href: '#get-started'
    }
];

const Features = () => {
    return (
        <section className="features-section" id="features">
            <div className="features-container">

                <div className="features-heading">
                    <span className="section-label">
                        WHAT WE OFFER
                    </span>

                    <h2>
                        Everything you need to
                        <span> get online.</span>
                    </h2>

                    <p>
                        Whether you want to learn deployment yourself
                        or receive professional assistance, DeployEasy
                        provides the tools and support to move forward.
                    </p>
                </div>

                <div className="features-grid">
                    {features.map((feature) => (
                        <article className="feature-card" key={feature.number}>

                            <div className="feature-top">
                                <span className="feature-number">
                                    {feature.number}
                                </span>

                                <div className="feature-icon">
                                    {feature.icon}
                                </div>
                            </div>

                            <h3>{feature.title}</h3>

                            <p>{feature.description}</p>
                            <div className="card-accent-line"></div>

                        </article>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Features;
