import React, { useState, useEffect } from 'react';
import { resumeData } from '../data';

import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-container">
                <a href="#" className="navbar-logo">
                    &lt;{resumeData.personalInfo.name.split(' ')[0]} /&gt;
                </a>

                <div className={`menu-icon ${menuOpen ? 'active' : ''}`} onClick={toggleMenu}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
                    <li className="nav-item">
                        <a href="#about" className="nav-links" onClick={() => setMenuOpen(false)}>About</a>
                    </li>
                    <li className="nav-item">
                        <a href="#skills" className="nav-links" onClick={() => setMenuOpen(false)}>Skills</a>
                    </li>
                    <li className="nav-item">
                        <a href="#projects" className="nav-links" onClick={() => setMenuOpen(false)}>Projects</a>
                    </li>
                    <li className="nav-item">
                        <a href="#experience" className="nav-links" onClick={() => setMenuOpen(false)}>Experience & Edu</a>
                    </li>
                    <li className="nav-item">
                        <a href="#contact" className="nav-links btn btn-outline nav-btn" onClick={() => setMenuOpen(false)}>Contact</a>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
