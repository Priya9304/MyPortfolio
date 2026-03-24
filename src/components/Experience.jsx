import React from 'react';
import { resumeData } from '../data';
import './Experience.css';

const Experience = () => {
    const { training, education, certificates, achievements } = resumeData;

    return (
        <section id="experience" className="experience-section">
            <div className="container">

                <div className="experience-content">
                    <div className="experience-column">
                        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>Training & Experience</h2>
                        <div className="timeline">
                            {training.map((item, index) => (
                                <div key={index} className="timeline-item animate-in">
                                    <div className="timeline-dot"></div>
                                    <div className="timeline-content glass-panel">
                                        <h3 className="timeline-title">{item.title}</h3>
                                        <span className="timeline-date">{item.date}</span>
                                        <ul className="timeline-points">
                                            {item.points.map((point, i) => (
                                                <li key={i}>{point}</li>
                                            ))}
                                        </ul>
                                        {item.link && (
                                            <div style={{ marginTop: '1.25rem' }}>
                                                <a href={item.link} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.9rem' }}>
                                                    View Certificate
                                                </a>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem', marginTop: '4rem' }}>Achievements</h2>
                        <div className="achievements-list glass-panel animate-in">
                            <ul>
                                {achievements.map((item, index) => (
                                    <li key={index}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ minWidth: '20px', marginTop: '2px' }}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="experience-column">
                        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>Education</h2>
                        <div className="timeline">
                            {education.map((item, index) => (
                                <div key={index} className="timeline-item animate-in" style={{ animationDelay: `${0.1 * index}s` }}>
                                    <div className="timeline-dot"></div>
                                    <div className="timeline-content glass-panel">
                                        <h3 className="timeline-title">{item.institution}</h3>
                                        <div className="timeline-meta">
                                            <span className="timeline-degree">{item.degree} {item.major && `- ${item.major}`}</span>
                                            <span className="timeline-date">{item.date}</span>
                                        </div>
                                        <p className="timeline-score">{item.score}</p>
                                        <p className="timeline-location">{item.location}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem', marginTop: '4rem' }}>Certifications</h2>
                        <div className="certificates-grid">
                            {certificates.map((cert, index) => (
                                <div key={index} className="certificate-card glass-panel animate-in" style={{ animationDelay: `${0.2 * index}s` }}>
                                    <div className="cert-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
                                    </div>
                                    <div className="cert-info" style={{ flexGrow: 1 }}>
                                        <h4>{cert.title}</h4>
                                        <span className="cert-issuer">{cert.issuer}</span>
                                        <span className="cert-date">{cert.date}</span>
                                    </div>
                                    <a href={cert.link} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.9rem' }}>
                                        View
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Experience;
