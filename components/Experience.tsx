const experiences = [
    {
        title: 'Software Engineer',
        company: 'Frugal Innovation Hub',
        location: 'Santa Clara, United States',
        period: 'Jan 2025 — Present',
        details: [
            'Engineered a responsive UI with Flutter and Dart for a bilingual quiz app, surfacing AI suggestions and progress summaries, resulting in a 35% increase in weekly active users',
            'Implemented a dedicated PostgreSQL database layer to store per-user quiz sessions, improving the reliability of analytics queries and cutting ad-hoc reporting time by 40%',
            'Wrote optimized SQL queries and aggregation pipelines to compute user-level engagement, difficulty progression, and retention metrics, improving instructor reporting efficiency by 30%',
            'Integrated Firebase Analytics event streams with backend query results, wiring change listeners that pushed real-time insights and boosted experiment iteration speed by 25%',
        ],
    },
    {
        title: 'Software Engineer',
        company: 'Tata Consultancy Services',
        location: 'Bengaluru, India',
        period: 'Mar 2021 — Jan 2023',
        details: [
            'Developed and tested enterprise Java applications using Spring Boot, Spring MVC, and Hibernate to manage secure transaction processing and customer account data',
            'Developed and maintained responsive frontend interfaces using React, integrating with REST APIs that streamlined banking workflows and improved user task completion rates by 25%',
            'Designed relational data models on Oracle database, cutting API latency by up to 80% and improving customer portal response times',
            'Implemented automated E2E and API testing frameworks using Python and Postman, achieving 80% test coverage and 99% release reliability',
            'Built a Docker-based CI/CD pipeline on AWS, reducing recovery time by 30% and improving system resilience',
        ],
    },
    {
        title: 'Software Engineer Intern',
        company: 'Grid R&D',
        location: 'Bengaluru, India',
        period: 'Jan 2021 — Mar 2021',
        details: [
            'Developed and tested a robust canvas-based learning platform for an educational institution, integrating backend systems for secure user authentication',
            'Implemented automated role-based access control using React.js with JWT-based authentication, reducing unauthorized access support tickets by 92%',
            'Engineered and optimized MongoDB schema designs with Express.js backend APIs and AWS cloud deployment, reducing database storage costs by 70%',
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
                                    <span className="timeline-date">{exp.period}</span>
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
