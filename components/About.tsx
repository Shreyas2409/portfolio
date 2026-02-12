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
                        I&apos;m a Software Engineer with 3+ years of experience engineering distributed backend systems
                        and Generative AI solutions. I specialize in building Retrieval-Augmented Generation (RAG) pipelines
                        with LangChain and Vector Databases like Neo4j, and designing scalable platforms supporting 100K+
                        concurrent connections.
                    </p>
                    <p>
                        With a Master&apos;s degree in Computer Science from Santa Clara University, I build enterprise
                        full-stack applications using React, Python (FastAPI, Flask), and Java (Spring Boot), deploying
                        to AWS and Google Cloud via Docker and Kubernetes. I&apos;m passionate about using technology
                        to create positive social impact.
                    </p>
                </div>
            </div>
        </section>
    );
}
