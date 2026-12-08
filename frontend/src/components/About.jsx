
import '../styles/About.css';

const principles = [
    {
        number: '01',
        title: 'Learn independently',
        description:
            'Access practical tutorials that help you understand deployment technologies and hosting processes.'
    },
    {
        number: '02',
        title: 'Get the right guidance',
        description:
            'When you encounter difficulties, submit your project and request assistance from our administrator.'
    },
    {
        number: '03',
        title: 'Make progress with confidence',
        description:
            'Follow your project progress, receive feedback and get your hosted application link when it is ready.'
    }
];

const About = () => {
    return (
        <section className="about-section" id="about">
            <div className="about-container">

                <div className="about-content">
                    <span className="section-label">
                        ABOUT DEPLOYEASY
                    </span>

                    <h2>
                        Deployment shouldn't be
                        <span> a barrier to your ideas.</span>
                    </h2>

                    <p>
                        Building an application is only part of the journey.
                        Getting it online can be challenging, especially
                        when you're still learning the tools and technologies
                        involved.
                    </p>

                    <p>
                        DeployEasy was created to make that journey easier.
                        We bring together practical learning resources and
                        deployment assistance so beginners can move from
                        writing code to hosting their applications online.
                    </p>
                </div>

                <div className="about-principles">
                    {principles.map((principle) => (
                        <article
                            className="about-principle"
                            key={principle.number}
                        >
                            <span className="about-number">
                                {principle.number}
                            </span>

                            <div>
                                <h3>{principle.title}</h3>
                                <p>{principle.description}</p>
                            </div>
                        </article>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default About;
