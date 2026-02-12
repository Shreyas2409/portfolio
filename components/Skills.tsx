const skillCategories = [
    {
        title: 'Languages',
        skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'Rust', 'HTML', 'CSS'],
    },
    {
        title: 'Frameworks',
        skills: ['Spring Boot', 'React', 'FastAPI', 'Flask', 'Express', 'Node.js', 'Next.js', 'Keras', 'TensorFlow', 'LangChain'],
    },
    {
        title: 'Data Technologies',
        skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Neo4j', 'Data Modeling', 'Data Persistence'],
    },
    {
        title: 'DevOps Tools',
        skills: ['Git', 'CI/CD', 'RabbitMQ', 'Kafka', 'Prometheus', 'Docker', 'Kubernetes', 'Jira', 'Postman', 'Confluence'],
    },
    {
        title: 'Cloud Platforms',
        skills: ['AWS', 'GCP', 'Cloud Firestore', 'AWS Serverless'],
    },
];

export default function Skills() {
    return (
        <section className="section skills" id="skills">
            <div className="container">
                <h2 className="section-title">Tech Stack</h2>
                <div className="skills-container">
                    {skillCategories.map((category) => (
                        <div key={category.title} className="skill-category">
                            <h3>{category.title}</h3>
                            <div className="skill-tags">
                                {category.skills.map((skill) => (
                                    <span key={skill} className="skill-tag">{skill}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
