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
                    Software Engineer at Frugal Innovation Hub, a non-profit at Santa Clara University.
                    Experienced in developing scalable backend systems, cloud-native applications, and Generative AI solutions.
                    Proficient in Python, Java, and React, with expertise in CI/CD automation, containerization, and AWS.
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
