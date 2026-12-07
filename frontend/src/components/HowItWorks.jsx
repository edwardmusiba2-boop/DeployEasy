
import '../styles/HowItWorks.css';

const steps = [
    {
        number: '01',
        title: 'Learn how deployment works',
        description:
            'Explore practical tutorials that guide you through preparing and hosting your applications using different technologies.',
        icon: '</>',
        tag: 'LEARN'
    },
    {
        number: '02',
        title: 'Submit your project',
        description:
            'If you need assistance, upload your project files and provide the information needed by our deployment support team.',
        icon: '↑',
        tag: 'GET ASSISTANCE'
    },
    {
        number: '03',
        title: 'Get your application online',
        description:
            'Our administrator reviews your submission, assists with hosting and shares the hosted application link when it is ready.',
        icon: '↗',
        tag: 'GO LIVE'
    }
];

const HowItWorks = () => {
    return (
        <section className="how-section" id="how-it-works">
            <div className="how-container">

                <div className="section-heading">
                    <span className="section-label">
                        SIMPLE PROCESS
                    </span>

                    <h2>
                        From writing code to
                        <span> going live.</span>
                    </h2>

                    <p>
                        DeployEasy gives you the knowledge and support
                        you need to get your applications online.
                    </p>
                </div>

                <div className="how-cards">
                    {steps.map((step) => (
                        <article className="how-card" key={step.number}>
                            <div className="how-card-top">
                                <span className="how-number">
                                    {step.number}
                                </span>

                                <span className="how-icon">
                                    {step.icon}
                                </span>
                            </div>

                            <span className="how-tag">
                                {step.tag}
                            </span>

                            <h3>{step.title}</h3>

                            <p>{step.description}</p>
                        </article>
                    ))}
                </div>

                <div className="how-bottom">
                    <p>
                        You can learn independently or request
                        assistance whenever you need it.
                    </p>

                    <a href="#get-started">
                        Start your journey <span>→</span>
                    </a>
                </div>

            </div>
        </section>
    );
};

export default HowItWorks;
