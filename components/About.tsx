export default function About() {
    const cards = [
        { icon: '📍', title: 'Location', value: 'Santa Clara, CA' },
        { icon: '💼', title: 'Current Role', value: 'Software Engineer @ Frugal Innovation Hub' },
        { icon: '🎓', title: 'Education', value: 'MS Computer Science, SCU' },
    ];

    return (
        <section className="section about" id="about">
            <div className="container">
                <h2 className="section-title">Who I am</h2>
                <div className="about-grid">
                    {cards.map((card) => (
                        <div key={card.title} className="about-card">
                            <div className="about-icon">{card.icon}</div>
                            <h3>{card.title}</h3>
                            <p>{card.value}</p>
                        </div>
                    ))}
                </div>
                <div className="about-text">
                    <p>
                        I&apos;m a Software Engineer at Frugal Innovation Hub, a non-profit organization at Santa Clara University
                        focused on developing innovative solutions for underserved communities. I specialize in building
                        scalable backend systems, high-performance microservices, and LangChain-based conversational AI.
                    </p>
                    <p>
                        With a Master&apos;s degree in Computer Science from Santa Clara University, I bring practical
                        expertise in CI/CD automation, containerization with Docker and Kubernetes, and AWS cloud deployment.
                        I&apos;m passionate about using technology to create positive social impact.
                    </p>
                </div>
            </div>
        </section>
    );
}
