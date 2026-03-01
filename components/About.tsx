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
                        I&apos;m a Full‑Stack & GenAI Engineer with 3+ years of experience building distributed backend systems
                        and AI‑powered web applications. I specialize in designing platforms handling 100K+ concurrent connections
                        using Python/Java, PostgreSQL, RabbitMQ, and Kubernetes, as well as building production RAG pipelines
                        with LangChain and Neo4j for document QA and tutoring.
                    </p>
                    <p>
                        With a Master&apos;s degree in Computer Science from Santa Clara University, I deliver full‑stack features
                        in React and Next.js, and integrate cutting-edge LLMs and analytics into user‑facing products on AWS and GCP.
                        I&apos;m passionate about using technology to create positive social impact.
                    </p>
                </div>
            </div>
        </section>
    );
}
