import React, { useState } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link"; 
import ProjectDetails from "./ProjectDetails";
import WorkExp from "./WorkExp"; 
import Research from "./Research";
import Hobbies from "./Hobbies";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import profilePic from "./assets/photoshoot16.JPG";
import passport from "./assets/photoshoot15.JPG";
import Mphasis from "./assets/Mphasis_bg_logo2.jpeg";
import Diana from "./assets/YT.png";
import WasteImage from "./assets/waste.png";
import Jarvis from "./assets/jarvis.png";
import Msit from "./assets/certificate_rec.jpg";
import dosto from "./assets/GIRL_ART.jpg";

import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // ✅ hide hero when not on home route
  const hideHero = !["/", "/#home"].includes(location.pathname);

  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-brand">
          <img src={profilePic} alt="Aditya Vashisht" className="profile-logo" />{" "}
          ADITYA V.
        </div>
        <button
          className="hamburger"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          ☰
        </button>
        <ul
          className={`nav-links ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(false)} 
        >
          <li><HashLink smooth to="/#about">About</HashLink></li>
          <li><HashLink smooth to="/#workexp">Work Exp</HashLink></li>
          <li><HashLink smooth to="/#projects">Projects</HashLink></li>
          <li><HashLink smooth to="/#research">Research</HashLink></li>
          <li><HashLink smooth to="/#hobbies">Hobbies</HashLink></li>
          <li><HashLink smooth to="/#contact">Contact</HashLink></li>
          <li><HashLink smooth to="/#contact">Resume</HashLink></li>
          <li><HashLink smooth to="/#home">HOME</HashLink></li>
        </ul>
      </nav>

      {/* Hero (only on homepage) */}
      {!hideHero && (
        <header id="home" className="App-header">
          <img src={profilePic} alt="Aditya Vashisht" className="profile-pic" />{" "}
          ADITYA V.
          <h1>Aditya Vashisht</h1>
          <p>Summer Intern @Mphasis | Gen AI NLP & ML Enthusiast</p>
        </header>
      )}

      {/* Routes */}
      <Routes>
        <Route
          path="/"
          element={
            <main>
              {/* About */}
              <section id="about">
                <h2>About Me</h2>
                <div className="about-image-container">
                  <img src={passport} alt="Aditya Vashisht" className="passport-pic" />
                </div>
                <p>
                  🚀 Passionate about building the future with tech that matters.
                  I'm a 4th-year B.Tech student majoring in Artificial Intelligence
                  & Machine Learning, deeply interested in crafting real-world
                  solutions at the intersection of AI, software engineering, and
                  human insight. From building my own virtual assistant “JARVIS” to
                  contributing to open-source projects like AsyncAPI and creating
                  intelligent systems with OpenCV and image captioning models — I
                  thrive on solving complex problems through clean code and creative
                  thinking. 💡 I’ve developed projects across domains like:
                  AI/ML (NLP, CNN-LSTM captioning, sentiment analysis).
                </p>
              </section>

              {/* Work Experience */}
              <section id="workexp">
                <h2>Work Experience</h2>
                <div className="project-list-mphasis">
                  <Link to="/workexp" className="project-item">
                    <img src={Mphasis} alt="Work Experience" />
                    <h3>Work Experience</h3>
                    <p>Check out my internships & work history</p>
                  </Link>
                </div>
              </section>

              {/* Projects */}
              <section id="projects">
                <h2>Projects</h2>
                <div className="project-list">
                  <Link to="/projects/youtube-summarizer" className="project-item">
                    <img src={Diana} alt="YouTube Video Summarizer" />
                    <h3>YouTube Video Summarizer</h3>
                    <p>CNN + RNN based video summarization tool</p>
                  </Link>

                  <Link to="/projects/waste-classifier" className="project-item">
                    <img src={WasteImage} alt="Waste Classifier App" />
                    <h3>Waste Classifier App</h3>
                    <p>Flutter app with TensorFlow Lite integration</p>
                  </Link>

                  <Link to="/projects/jarvis" className="project-item">
                    <img src={Jarvis} alt="JARVIS Assistant" />
                    <h3>JARVIS Assistant</h3>
                    <p>Python voice assistant with speech recognition</p>
                  </Link>
                </div>
              </section>

              {/* Research Work */}
              <section id="research">
                <h2>Research Work</h2>
                <div className="project-list">
                  <Link to="/research" className="project-item">
                    <img src={Msit} alt="Research Work" />
                    <h3>Research Work</h3>
                    <p>Explore my academic & applied research</p>
                  </Link>
                </div>
              </section>

              {/* Hobbies */}
              <section id="hobbies">
                <h2>Hobbies</h2>
                <div className="project-list">
                  <Link to="/hobbies" className="project-item">
                    <img src={dosto} alt="Hobbies" />
                    <h3>Hobbies</h3>
                    <p>Beyond code: PHILOSOPHY, ART, FITNESS & more</p>
                  </Link>
                </div>
              </section>

              {/* Contact */}
              <section id="contact">
                <h2>Contact</h2>
                <p>
                  Email:{" "}
                  <a href="mailto:avdelhistar@gmail.com" className="contact-link">
                    avdelhistar@gmail.com
                  </a>
                </p>
                <p>
                  LinkedIn:{" "}
                  <a
                    href="https://www.linkedin.com/in/aditya08vashisht/"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-link"
                  >
                    linkedin.com/in/aditya08vashisht
                  </a>
                </p>
                <br />
                <br />
                <a
                  href="./PDFs/aditya_vashisht.pdf"
                  download
                  className="btn resume-btn"
                >
                  Download Resume
                </a>
              </section>
            </main>
          }
        />

        {/* Project Detail Pages */}
        <Route path="/projects/:id" element={<ProjectDetails />} />
        <Route path="/workexp" element={<WorkExp />} />
        <Route path="/research" element={<Research />} />
        <Route path="/hobbies" element={<Hobbies />} />
      </Routes>

      {/* Footer */}
      <footer>
        <p>© 2025 Aditya Vashisht. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
