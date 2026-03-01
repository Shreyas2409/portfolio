const educationData = [
    {
        icon: '🎓',
        degree: 'Master of Science in Computer Science',
        school: 'Santa Clara University',
        location: 'Santa Clara, CA',
        period: 'Sep 2023 — Jun 2025',
        focus: 'Focus: AI/ML, Distributed Systems, Cloud Computing',
    },
    {
        icon: '🎓',
        degree: 'Bachelor of Engineering, Computer Science',
        school: 'Visvesvaraya Technological University',
        location: 'India',
        period: 'Aug 2016 — Aug 2020',
        focus: 'Strong foundation in Computer Science fundamentals',
    },
];

export default function Education() {
    return (
        <section className="section education" id="education">
            <div className="container">
                <h2 className="section-title">Education</h2>
                <div className="education-grid">
                    {educationData.map((edu, index) => (
                        <div key={index} className="education-card">
                            <div className="education-icon">{edu.icon}</div>
                            <div className="education-details">
                                <h3>{edu.degree}</h3>
                                <p className="education-school">{edu.school}</p>
                                <p className="education-location">{edu.location}</p>
                                <p className="education-date">{edu.period}</p>
                                <p className="education-focus">{edu.focus}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
