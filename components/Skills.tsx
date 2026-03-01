const skillCategories = [
    {
        title: 'Languages',
        skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'Rust', 'CSS', 'HTML'],
    },
    {
        title: 'Backend',
        skills: ['Spring Boot', 'FastAPI', 'Flask', 'Express', 'Node.js'],
    },
    {
        title: 'Frontend',
        skills: ['React', 'Next.js', 'Redux', 'Material-UI', 'Tailwind'],
    },
    {
        title: 'GenAI & ML',
        skills: ['LangChain', 'TensorFlow', 'Keras', 'ONNX', 'RAG', 'Prompt Engineering'],
    },
    {
        title: 'Data Technologies',
        skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Neo4j', 'Redis'],
    },
    {
        title: 'Cloud & DevOps',
        skills: ['Docker', 'Prometheus', 'Kubernetes', 'AWS', 'RabbitMQ', 'CI/CD', 'Kafka', 'GCP'],
    },
    {
        title: 'Tools',
        skills: ['Git', 'Jira', 'Postman', 'Confluence'],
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
