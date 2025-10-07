import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
const Navbar: React.FC = () => {
    return (
        <nav className="navbar">
            <div className="logo">
                Aviral <span>Shukla</span>
            </div>


            <ul className="nav-links">
                <li><Link to="/about">About</Link></li>
                <li><Link to="/projects">Projects</Link></li>
                <li><Link to="/skills">Skills</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a></li>
            </ul>

        </nav>
    );
};

export default Navbar;
