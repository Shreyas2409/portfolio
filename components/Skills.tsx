const skillCategories = [
    {
        title: 'Programming Languages',
        skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS', 'C'],
    },
    {
        title: 'Frameworks',
        skills: ['Spring Boot', 'FastAPI', 'Flask', 'React', 'Node.js', 'Express', 'Next.js', 'TensorFlow', 'Keras', 'LangChain'],
    },
    {
        title: 'Databases & Messaging',
        skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Neo4j', 'RabbitMQ', 'Kafka', 'Cloud Firestore', 'Oracle'],
    },
    {
        title: 'Cloud & DevOps',
        skills: ['AWS', 'Docker', 'Kubernetes', 'Git', 'Postman', 'Jira', 'Confluence', 'CI/CD'],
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
