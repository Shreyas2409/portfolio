'use client';

import { useState } from 'react';
import { GitHubIcon, ExternalLinkIcon } from './Icons';

type Category = 'All' | 'AI/ML' | 'Full Stack' | 'Systems' | 'Backend' | 'IoT';

interface Project {
    icon: string;
    title: string;
    description: string;
    tags: string[];
    link: string;
    demoLink?: string;
    category: Category[];
    featured?: boolean;
}

const projects: Project[] = [
    // Featured Projects
    {
        icon: '🖼️',
        title: 'Rust Image Transform',
        description: 'Built an async Rust web service using Axum supporting 5 image transformation operations (resize, crop, rotate, grayscale, blur), achieving sub-100ms p95 latency and deployed on Render with zero-downtime rolling updates.',
        tags: ['Rust', 'image crate', 'Clap', 'Cargo'],
        link: 'https://github.com/Shreyas2409/Rust-Image-Transform',
        demoLink: 'https://rust-image-transform.onrender.com/',
        category: ['Backend', 'Systems'],
        featured: true,
    },
    {
        icon: '🤖',
        title: 'AI Agent Story Teller',
        description: 'Multi-agent workflow system to generate high-quality, safe, and age-appropriate bedtime stories for children aged 5-10. Leverages OpenAI and agentic AI patterns for content creation.',
        tags: ['Python', 'OpenAI', 'LangChain', 'Multi-Agent', 'AI'],
        link: 'https://github.com/Shreyas2409/AI-agent-story-teller',
        category: ['AI/ML'],
        featured: true,
    },
    {
        icon: '📚',
        title: 'Chat with Your Book',
        description: 'Developed a resilient retrieval QA system with Neo4j vector search and LangChain orchestration, using ReAct reasoning and LLM‑as‑Judge prompts to improve answer faithfulness and reduce hallucinations.',
        tags: ['Python', 'FastAPI', 'LangChain', 'Ollama', 'Neo4j', 'Docker'],
        link: 'https://github.com/Shreyas2409/book-rag',
        category: ['AI/ML', 'Full Stack'],
        featured: true,
    },
    {
        icon: '💳',
        title: 'Payment Service',
        description: 'Scalable microservices-based order processing system using FastAPI, PostgreSQL, and Redis caching. Features API Gateway and Apache Kafka for inter-service communication.',
        tags: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Kafka', 'Microservices'],
        link: 'https://github.com/Shreyas2409/Payment-service',
        category: ['Backend', 'Systems'],
        featured: true,
    },
    {
        icon: '📰',
        title: 'Distributed Tech News Delivery System',
        description: 'Architected a gossip-protocol pub-sub system with leader election and Lamport clock mutual exclusion, sustaining 100K+ concurrent connections under load testing on Amazon EKS with auto-scaling Docker containers.',
        tags: ['Python', 'Flask', 'RabbitMQ', 'Docker', 'Kubernetes'],
        link: 'https://github.com/Shreyas2409/Distributed-Tech-news-delivery-system',
        category: ['Systems', 'Backend'],
        featured: true,
    },
    {
        icon: '🏥',
        title: 'Pneumonia Prediction via Medical Images',
        description: 'Devised an AI-powered diagnostic pipeline using a Flask microservice and VGG-16 CNN, achieving 90% classification accuracy for pneumonia prediction.',
        tags: ['Python', 'Flask', 'TensorFlow', 'Keras', 'ONNX', 'React'],
        link: 'https://github.com/Shreyas2409/Pneumonia-Prediction-using-Medical-Image-Modality',
        category: ['AI/ML', 'Full Stack'],
        featured: true,
    },
    // Other Projects
    {
        icon: '🍔',
        title: 'FoodApp',
        description: 'Complete backend API for a food ordering service built with Spring Boot. Demonstrates practical implementation of Gang of Four (GoF) design patterns in a real-world application.',
        tags: ['Java', 'Spring Boot', 'Design Patterns', 'REST API'],
        link: 'https://github.com/Shreyas2409/FoodApp',
        category: ['Backend'],
    },
    {
        icon: '🌐',
        title: 'HTTP Web Server',
        description: 'Multi-threaded HTTP server implemented in Java supporting both HTTP 1.0 and HTTP 1.1 protocols. Features comprehensive logging and concurrent connection handling.',
        tags: ['Java', 'HTTP', 'Multi-threading', 'Networking', 'Logging'],
        link: 'https://github.com/Shreyas2409/HTTP-web-server',
        category: ['Systems', 'Backend'],
    },
    {
        icon: '🌱',
        title: 'Garden Simulation',
        description: 'Automated garden simulation using Object-oriented design principles and JavaFX for the frontend. Features automated watering, environmental monitoring, and plant lifecycle management.',
        tags: ['Java', 'JavaFX', 'OOP', 'Log4j', 'Simulation'],
        link: 'https://github.com/Shreyas2409/Garden-simulation',
        category: ['Full Stack'],
    },
    {
        icon: '👤',
        title: 'Face Recognition System',
        description: 'Computer vision pipeline using Haar Cascades for face detection, LBPH for feature embedding, PCA for dimensionality reduction, and SVM for classification achieving 97% accuracy.',
        tags: ['Python', 'OpenCV', 'Scikit-learn', 'SVM', 'PCA'],
        link: 'https://github.com/Shreyas2409/Face-Recognition',
        category: ['AI/ML'],
    },
    {
        icon: '📅',
        title: 'Student-Teacher Booking Appointment',
        description: 'Web application for students to book appointments with teachers. Built with React, Firebase for backend, and React Bootstrap for styling with real-time updates.',
        tags: ['React', 'Firebase', 'React Bootstrap', 'React Hooks'],
        link: 'https://github.com/Shreyas2409/Student-Teacher-Booking-Appointment',
        category: ['Full Stack'],
    },
    {
        icon: '📋',
        title: 'Assignment Management (MongoDB)',
        description: 'Full-stack assignment management application using MERN stack. Features include assignment creation, submission tracking, and grade management with Material UI.',
        tags: ['Node.js', 'MongoDB', 'React', 'Express', 'Material UI'],
        link: 'https://github.com/Shreyas2409/Assignment-Management-application-MongoDB',
        category: ['Full Stack'],
    },
    {
        icon: '📝',
        title: 'Assignment Management (MySQL)',
        description: 'Assignment management system built with React and Express using MySQL as the database. Features React Router for navigation and comprehensive CRUD operations.',
        tags: ['React', 'Express', 'MySQL', 'React Router'],
        link: 'https://github.com/Shreyas2409/Assignment-management-application',
        category: ['Full Stack'],
    },
    {
        icon: '📍',
        title: 'Distance Calculator',
        description: 'Web application that calculates distance between two cities using React frontend and Express backend with MySQL database for city coordinates storage.',
        tags: ['React', 'Express', 'MySQL', 'React Router', 'APIs'],
        link: 'https://github.com/Shreyas2409/Distance-calculator',
        category: ['Full Stack'],
    },
    {
        icon: '👥',
        title: 'Company Staff Management System',
        description: 'Web application for managing company staff built with HTML/CSS, JavaScript, and JSP. Features employee records, department management, and attendance tracking.',
        tags: ['JavaScript', 'JSP', 'HTML5', 'CSS', 'XML'],
        link: 'https://github.com/Shreyas2409/Company-Staff-Management-System',
        category: ['Full Stack'],
    },
    {
        icon: '🌡️',
        title: 'Arduino Weather Station',
        description: 'IoT weather station using Arduino for environmental monitoring. Collects temperature, humidity, and pressure data with sensor integration and data logging.',
        tags: ['Arduino', 'IoT', 'C++', 'Sensors', 'Embedded'],
        link: 'https://github.com/Shreyas2409/Arduino',
        category: ['IoT'],
    },
    {
        icon: '🔌',
        title: 'Peer-to-Peer Socket Communication',
        description: 'Java-based peer-to-peer communication system using socket programming. Demonstrates network programming fundamentals and direct client communication.',
        tags: ['Java', 'Sockets', 'Networking', 'P2P'],
        link: 'https://github.com/Shreyas2409/assignment1',
        category: ['Systems'],
    },
    {
        icon: '🏎️',
        title: 'Race Car Simulation',
        description: 'Computer graphics mini-project featuring a race car simulation built with OpenGL. Demonstrates 3D rendering, animation, and interactive graphics programming.',
        tags: ['OpenGL', 'C++', 'Computer Graphics', '3D Rendering'],
        link: 'https://github.com/Shreyas2409/Race-car-stimulation',
        category: ['Systems'],
    },
];

const categories: Category[] = ['All', 'AI/ML', 'Full Stack', 'Systems', 'Backend', 'IoT'];

export default function Projects() {
    const [activeCategory, setActiveCategory] = useState<Category>('All');
    const [showAll, setShowAll] = useState(false);

    const filteredProjects = activeCategory === 'All'
        ? projects
        : projects.filter(project => project.category.includes(activeCategory));

    const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 6);

    return (
        <section className="section projects" id="projects">
            <div className="container">
                <h2 className="section-title">Featured Work</h2>

                {/* Category Filter */}
                <div className="projects-filter">
                    {categories.map((category) => (
                        <button
                            key={category}
                            className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                            onClick={() => {
                                setActiveCategory(category);
                                setShowAll(false);
                            }}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="projects-grid">
                    {displayedProjects.map((project, index) => (
                        <div key={index} className={`project-card ${project.featured ? 'featured' : ''}`}>
                            <div className="project-header">
                                <span className="project-icon">{project.icon}</span>
                                <div className="project-links">
                                    {project.featured && <span className="featured-badge">Featured</span>}
                                    {project.demoLink && (
                                        <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="project-link demo-link" title="Live Demo">
                                            <ExternalLinkIcon size={20} />
                                        </a>
                                    )}
                                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link" title="View Code">
                                        <GitHubIcon size={20} />
                                    </a>
                                </div>
                            </div>
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-description">{project.description}</p>
                            <div className="project-categories">
                                {project.category.map((cat) => (
                                    <span key={cat} className="category-badge">{cat}</span>
                                ))}
                            </div>
                            <div className="project-tags">
                                {project.tags.map((tag) => (
                                    <span key={tag} className="tag">{tag}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {filteredProjects.length > 6 && (
                    <div className="projects-toggle">
                        <button
                            className="toggle-btn"
                            onClick={() => setShowAll(!showAll)}
                        >
                            {showAll ? 'Show Less' : `Show All (${filteredProjects.length})`}
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
