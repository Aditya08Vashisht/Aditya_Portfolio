import React from "react";
import { Link } from "react-router-dom";
import Office from "./assets/Mphasis_bg_logo2.jpeg";
import Full_stack from "./assets/DCT.png";
// Sample data (you can expand later like project details)
const workExperiences = [
  {
    role: "Summer Intern",
    company: "Mphasis",
    duration: "July 2025 - Present",
    description:
      "Works on building ML pipelines and model deployment, improving performance by accuracy and results for the data insights.",
    image: [Office]
  },
  {
    role: "Full-Stack Developer Intern",
    company: "Startup- Data Culture Technologies",
    duration: "July 2024 - October 2024",
    description:
      "Developed scalable web applications with React and Node.js, enhancing user engagement.",
    image: [Full_stack]

  },
];

export default function WorkExp() {
  return (
    <div className="workexp-container">
      <h1 className="workexp-container bg-[#022f42] text-white text-[2rem] p-4 rounded-lg">Work Experience</h1>
      <div className="workexp-list">
        {workExperiences.map((exp, index) => (
          <div key={index} className="workexp-card">
            <img src={exp.image} alt={exp.role} />
            <h2>{exp.role}</h2>
            <h3>{exp.company}</h3>
            <p>{exp.duration}</p>
            <p>{exp.description}</p>
          </div>
        ))}
      </div>
      <a
                    href="./PDFs/Aditya_Vashisht_certificate_DCT.pdf"
                    download
                    className="btn resume-btn"
                  >
                    Download DCT Completion Certificate
                  </a>
                  <br></br>
                  <br></br>
                  <br></br>
                  <Link to="/" className="btn back-btn">
                            ← Back to Home
                          </Link>
    </div>
  );
}
