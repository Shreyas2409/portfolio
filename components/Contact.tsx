'use client';

import { useState } from 'react';
import { SendIcon, LocationIcon, EmailIcon, GitHubIcon, LinkedInIcon, PhoneIcon } from './Icons';

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1000));
        alert('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
        setIsSubmitting(false);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section className="section contact" id="contact">
            <div className="container">
                <h2 className="section-title">Let&apos;s Connect</h2>
                <div className="contact-grid">
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder="Your name"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="your@email.com"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows={5}
                                value={formData.message}
                                onChange={handleChange}
                                required
                                placeholder="Your message..."
                            />
                        </div>
                        <button type="submit" className="submit-btn" disabled={isSubmitting}>
                            {isSubmitting ? 'Sending...' : 'Send Message'}
                            <SendIcon />
                        </button>
                    </form>
                    <div className="contact-info">
                        <div className="contact-item">
                            <div className="contact-icon"><LocationIcon /></div>
                            <div>
                                <h4>Location</h4>
                                <p>Santa Clara, CA</p>
                            </div>
                        </div>
                        <div className="contact-item">
                            <div className="contact-icon"><EmailIcon /></div>
                            <div>
                                <h4>Email</h4>
                                <p>shreyashosadurga@gmail.com</p>
                            </div>
                        </div>
                        <div className="contact-item">
                            <div className="contact-icon"><PhoneIcon /></div>
                            <div>
                                <h4>Phone</h4>
                                <p>(669) 292-9580</p>
                            </div>
                        </div>
                        <div className="contact-item">
                            <div className="contact-icon"><LinkedInIcon /></div>
                            <div>
                                <h4>LinkedIn</h4>
                                <a href="https://www.linkedin.com/in/shreyashosadurga" target="_blank" rel="noopener noreferrer">
                                    <p>linkedin.com/in/shreyashosadurga</p>
                                </a>
                            </div>
                        </div>
                        <div className="contact-item">
                            <div className="contact-icon"><GitHubIcon /></div>
                            <div>
                                <h4>GitHub</h4>
                                <a href="https://github.com/Shreyas2409" target="_blank" rel="noopener noreferrer">
                                    <p>github.com/Shreyas2409</p>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
