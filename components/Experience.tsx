const experiences = [
    {
        title: 'Software Engineer',
        company: 'Frugal Innovation Hub',
        location: 'Santa Clara, United States',
        period: 'Jan 2025 — Present',
        subtitle: '(Full-time: Aug 2025–Present | Part-time: Jan 2025–Aug 2025)',
        details: [
            'Engineered an interactive AI Tutor using Flutter and LLM, implementing distinct system prompts for bilingual personas to deliver age-appropriate biology education, driving a 35% increase in weekly active users.',
            'Built an automated quality evaluation pipeline that leverages LLMs to parse and score tutor responses on accuracy and engagement, establishing a rigorous safety guardrail for educational content.',
            'Implemented a dedicated Relational Database (PostgreSQL) layer to store per-user quiz sessions, improving the reliability of analytics queries and cutting ad-hoc reporting time by 40%.',
            'Wrote optimized SQL queries and aggregation pipelines to compute user-level engagement, difficulty progression, and retention metrics, improving instructor reporting efficiency by 30%, and ensuring scalability.',
            'Integrated Firebase Analytics event streams with backend query results, wiring change listeners that pushed real-time insights and boosted experiment iteration speed by 25%.',
        ],
    },
    {
        title: 'Software Engineer',
        company: 'Tata Consultancy Services',
        location: 'Bengaluru, India',
        period: 'Mar 2021 — Jan 2023',
        details: [
            'Collaborated with cross-functional Agile teams to develop enterprise Java applications using Spring Boot, Spring MVC, and Hibernate for secure transaction processing and customer account management.',
            'Deployed and maintained responsive frontend interfaces using React for the financial institution\'s web portal, integrating with REST APIs that improved user task completion rates by 25%.',
            'Designed relational data models on an Oracle database, cutting API latency by up to 80% and improving the client\'s customer portal response times.',
            'Implemented automated End-to-End Testing and API testing frameworks using Python and Postman, along with Unit Testing, increasing automated test coverage to 80% and improving release reliability to 99%, preventing critical service disruptions.',
            'Built a Docker-based CI/CD pipeline on AWS EKS with Enterprise Observability, orchestrating automated Kubernetes deployments, reducing recovery time by 30% and improving system resilience.',
        ],
    },
    {
        title: 'Software Engineer Intern',
        company: 'Grid R&D',
        location: 'Bengaluru, India',
        period: 'Jan 2021 — Mar 2021',
        details: [
            'Developed and tested RESTful APIs for a learning platform, integrating backend systems for secure user authentication and data management.',
            'Created an automated role-based access control using JWT-based authentication, reducing unauthorized access support tickets by 92% and improving system security.',
            'Engineered and optimized MongoDB schema designs with Express.js backend APIs and AWS cloud deployment, implementing PDF file routing to Cloudinary that directly reduced database storage costs by 70%.',
        ],
    },
];

export default function Experience() {
    return (
        <section className="section experience" id="experience">
            <div className="container">
                <h2 className="section-title">Experience</h2>
                <div className="timeline">
                    {experiences.map((exp, index) => (
                        <div key={index} className="timeline-item">
                            <div className="timeline-dot" />
                            <div className="timeline-content">
                                <div className="timeline-header">
                                    <div>
                                        <h3>{exp.title}</h3>
                                        <p className="company-name">{exp.company}</p>
                                        <p className="company-location">{exp.location}</p>
                                    </div>
                                    <div className="timeline-date-group">
                                        <span className="timeline-date">{exp.period}</span>
                                        {(exp as any).subtitle && <span className="timeline-subtitle">{(exp as any).subtitle}</span>}
                                    </div>
                                </div>
                                <ul className="timeline-details">
                                    {exp.details.map((detail, i) => (
                                        <li key={i}>{detail}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
