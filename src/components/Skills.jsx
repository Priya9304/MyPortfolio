import React from 'react';
import { resumeData } from '../data';
import './Skills.css';

const Skills = () => {
    const { languages, tools, softSkills } = resumeData.skills;

    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <h2 className="section-title">Technical Arsenal</h2>

                <div className="skills-grid">
                    <div className="glass-panel skill-category animate-in">
                        <div className="skill-icon languages-icon">
                            &lt;/&gt;
                        </div>
                        <h3>Languages</h3>
                        <div className="skill-tags">
                            {languages.map((skill, index) => (
                                <span key={index} className="skill-tag">{skill}</span>
                            ))}
                        </div>
                    </div>

                    <div className="glass-panel skill-category animate-in" style={{ animationDelay: '0.2s' }}>
                        <div className="skill-icon tools-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
                        </div>
                        <h3>Tools & Platforms</h3>
                        <div className="skill-tags">
                            {tools.map((skill, index) => (
                                <span key={index} className="skill-tag">{skill}</span>
                            ))}
                        </div>
                    </div>

                    <div className="glass-panel skill-category animate-in" style={{ animationDelay: '0.4s' }}>
                        <div className="skill-icon soft-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                        </div>
                        <h3>Soft Skills</h3>
                        <div className="skill-tags">
                            {softSkills.map((skill, index) => (
                                <span key={index} className="skill-tag">{skill}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
