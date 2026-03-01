const experiences = [
    {
        title: 'Software Engineer',
        company: 'Frugal Innovation Hub',
        location: 'Santa Clara, United States',
        period: 'Jan 2025 — Present',
        subtitle: '(Full-time: Aug 2025–Present | Part-time: Jan 2025–Aug 2025)',
        details: [
            'Engineered an interactive AI Tutor using Flutter and LLMs with tailored English/Spanish prompts for K‑8 biology education, driving a 35% increase in weekly active users.',
            'Built an AI‑driven content evaluation system using LLMs to score tutor responses on accuracy and engagement, improving internal content safety scores by 15%.',
            'Implemented a dedicated Relational Database (PostgreSQL) layer to store per-user quiz sessions, improving the reliability of analytics queries and cutting ad-hoc reporting time by 40%.',
            'Engineered optimized PostgreSQL queries and aggregation pipelines tracking engagement, difficulty progression, and retention across 10K+ student sessions, cutting instructor reporting time by 30% and enabling real-time dashboard scalability.',
            'Integrated Firebase Analytics event streams with backend query results, wiring change listeners that pushed real-time insights and boosted experiment iteration speed by 25%.',
        ],
    },
    {
        title: 'Software Engineer',
        company: 'Tata Consultancy Services',
        location: 'Bengaluru, India',
        period: 'Mar 2021 — Jan 2023',
        details: [
            'Built and maintained React-based frontend for a financial institution\'s web portal used by 200K+ customers, integrating 15+ REST API endpoints that improved user task completion rates by 25%.',
            'Developed secure transaction processing and account management modules in Java (Spring Boot, Spring MVC, Hibernate) within a 6-person Agile team, serving 500K+ banking customers and reducing transaction error rates by 20%.',
            'Designed relational data models on an Oracle database, cutting API latency by up to 80% and improving the client’s customer portal response times.',
            'Implemented automated End-to-End Testing and API testing frameworks using Python and Postman, along with Unit Testing, increasing test coverage to 80% and improving release reliability to 99%.',
            'Built a Docker-based CI/CD pipeline on AWS EKS with Enterprise Observability, orchestrating automated Kubernetes deployments, reducing recovery time by 30% and improving system resilience.',
        ],
    },
    {
        title: 'Software Engineer Intern',
        company: 'Grid R&D',
        location: 'Bengaluru, India',
        period: 'Jan 2021 — Mar 2021',
        details: [
            'Built and tested 10+ RESTful APIs for a learning platform using Node.js and Express, enabling secure JWT-based authentication and reducing average API response time by 35%.',
            'Delivered a role-based access control system utilizing JWT-based authentication protocols that protected sensitive resources, decreasing unauthorized access tickets by 92% and bolstering overall system security measures.',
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
