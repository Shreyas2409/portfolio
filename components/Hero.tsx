import { GitHubIcon, LinkedInIcon, EmailIcon, PhoneIcon } from './Icons';

export default function Hero() {
    return (
        <section className="hero" id="hero">
            <div className="hero-glow" />
            <div className="hero-content">
                <div className="status-badge">
                    <span className="status-dot" />
                    Software Engineer @ Frugal Innovation Hub
                </div>
                <h1 className="hero-title">Shreyas Hosadurga</h1>
                <p className="hero-tagline">Full-Stack & GenAI Engineer | Backend Systems | AI Solutions</p>
                <p className="hero-description">
                    Full‑Stack & GenAI Engineer with 3+ years of experience building distributed backend systems and AI‑powered web
                    applications. Designed platforms handling 100K+ concurrent connections using Python/Java, PostgreSQL, RabbitMQ,
                    and Kubernetes, and built production RAG pipelines with LangChain and Neo4j for document QA and tutoring.
                    Delivered full‑stack features in React and Next.js, integrating LLMs and analytics into user‑facing products on AWS
                    and GCP.
                </p>
                <div className="social-links">
                    <a href="https://github.com/Shreyas2409" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
                        <GitHubIcon />
                    </a>
                    <a href="https://www.linkedin.com/in/shreyashosadurga" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                        <LinkedInIcon />
                    </a>
                    <a href="mailto:shreyashosadurga@gmail.com" className="social-link" aria-label="Email">
                        <EmailIcon />
                    </a>
                    <a href="tel:+16692929580" className="social-link" aria-label="Phone">
                        <PhoneIcon />
                    </a>
                </div>
            </div>
        </section>
    );
}
