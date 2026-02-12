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
                <p className="hero-tagline">Software Engineer | Backend Systems | AI Solutions</p>
                <p className="hero-description">
                    Software Engineer with 3+ years of experience engineering distributed backend systems and Generative AI solutions,
                    including building RAG pipelines with LangChain and Vector Databases like Neo4j. Designed scalable platforms
                    supporting 100K+ concurrent connections and optimized Rust-based microservices to sustain high uptime.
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
