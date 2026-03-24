import React from 'react';
import { resumeData } from '../data';
import cvFile from '../assets/PallaviCV.pdf';
import './Hero.css';

const Hero = () => {
    const { name, role, email, linkedin, github } = resumeData.personalInfo;

    return (
        <section id="about" className="hero-section">
            <div className="container">
                <div className="hero-content">
                    <p className="hero-greeting animate-in" style={{ animationDelay: '0.1s' }}>Hi, my name is</p>
                    <h1 className="hero-name animate-in" style={{ animationDelay: '0.2s' }}>
                        <span className="text-gradient">{name}.</span>
                    </h1>
                    <h2 className="hero-role animate-in" style={{ animationDelay: '0.3s' }}>
                        I'm a {role}.
                    </h2>
                    <p className="hero-desc animate-in" style={{ animationDelay: '0.4s' }}>
                        I build modern, scalable, and responsive web applications. I have experience
                        in both frontend and backend development to create complete solutions.
                        I'm always eager to learn new technologies and solve challenging problems.
                    </p>

                    <div className="hero-cta animate-in" style={{ animationDelay: '0.5s', flexWrap: 'wrap' }}>
                        <a href="#projects" className="btn btn-primary">View My Work</a>
                        <a href={cvFile} download="Priya_Pallavi_CV.pdf" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                            Download CV
                        </a>
                        <a href={linkedin} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                            LinkedIn
                        </a>
                        <a href={`mailto:${email}`} className="btn btn-outline">Contact Me</a>
                    </div>

                    <div className="hero-socials animate-in" style={{ animationDelay: '0.6s' }}>
                        <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                        </a>
                        <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                        </a>
                    </div>
                </div>
            </div>
            <div className="hero-scroll-indicator">
                <a href="#skills">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-chevron-down"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </a>
            </div>
        </section>
    );
};

export default Hero;
