import React from "react";
import { useParams, Link } from "react-router-dom";
import Slider from "react-slick";
import WasteImage from "./assets/waste.png";
import Jarvis from "./assets/jarvis.png";
import Diana from "./assets/YT.png";
import Doc_summary from "./assets/Diana_summary.png";
import speak from "./assets/Eng.png";
import WasteImage2 from "./assets/waste2.png";
import speak_summary from "./assets/speak_summary.png";

// Project Data
const projects = {
  "youtube-summarizer": {
    title: "YouTube Video Summarizer",
    description:
      "An AI-powered app that summarizes YouTube videos by parsing transcripts and applying LLM-based contextual summarization. Built with LangChain, Groq’s Mistral model, and Streamlit, it delivers concise, accurate, and interactive summaries of long videos.",
    features: [
      "Fetches YouTube transcripts automatically.",
      "Chunks video text and embeds with FAISS vector search for efficient retrieval.",
      "Applies Groq-hosted Mistral model via LangChain for contextual summarization.",
      "Interactive Streamlit interface for querying and real-time summary display.",
      "Lightweight, cost-effective, and highly scalable design."
    ],
    setup: [
      "Clone the repo: `git clone https://github.com/Aditya08Vashisht/youtube-summarizer-via-LLMs.git`",
      "Install dependencies: `pip install -r requirements.txt`",
      "Run with Streamlit: `streamlit run app.py`"
    ],
    usage:
      "Paste a YouTube video URL, and the app fetches its transcript, processes it with LangChain + Groq models, and generates a structured summary with interactive querying support.",
    github: "https://github.com/Aditya08Vashisht/youtube-summarizer-via-LLMs",
    images: [Diana, Doc_summary, speak, speak_summary],
    tech: ["Python", "LangChain", "Groq (Mistral)", "Streamlit", "FAISS", "NLP"],
    highlights: [
      "Fast inference powered by Groq’s Mistral backend.",
      "End-to-end pipeline: transcript extraction → embedding → retrieval → summarization.",
      "User-friendly UI with interactive query-based exploration of video content."
    ]
  },
  "waste-classifier": {
    title: "Waste Classifier App",
    description:
      "The Smart Waste Management App is a Flutter-based mobile application that harnesses the power of AI and computer vision to help users identify and report waste efficiently. Whether you're trying to sort recyclables from organics or explore product sustainability via barcode scanning, this app bridges technology and eco-conscious action.",
    images: [WasteImage, WasteImage2 ],
    github: "https://github.com/Aditya08Vashisht/smart_waste_app",
    tech: ["Flutter", "TensorFlow Lite", "Mobile AI"],
    features: [
"✅ User Authentication",

"-> Secure login & registration system.",
<br></br>,
"📸 AI-Based Waste Classification",

"-> Integrated on-device TensorFlow Lite model to detect waste type: Recyclable or Organic.",
"-> Users can upload or capture images for classification.",
<br></br>,
"📦 Barcode Scanning",

"-> Real-time scanning of products using a dedicated barcode API.",
"-> Intended for future integrations with sustainability databases.",
<br></br>,
"💡 Minimalist UI with Eco Theme",

"-> Pastel colors and intuitive layout enhance usability and accessibility.",
    ],
  },
  jarvis: {
    title: "JARVIS Assistant",
    description:[
      "JARVIS is a lightweight virtual assistant designed to perform basic desktop tasks through speech recognition. The assistant listens for an activation keyword (Jarvis) and then executes voice commands, making your system smarter and hands-free.",

      "This project reflects my early practical exploration into Artificial Intelligence, Natural Language Processing, and human-computer interaction.",
    ],
    images: [Jarvis],
    github: "https://github.com/Aditya08Vashisht/JARVIS-MODEL",
    tech: ["Python", "SpeechRecognition", "Automation"]
  }
};

function ProjectDetails() {
  const { id } = useParams();
  const project = projects[id];

  if (!project) {
    return <h2>Project not found</h2>;
  }

  // Slider settings
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    adaptiveHeight: true
  };

  return (
    <div className="project-details">
      <h1 className="project-title">{project.title}</h1>

      {/* Image Carousel */}
      <Slider {...settings} className="project-slider">
        {project.images.map((img, index) => (
          <div key={index} className="slide">
            <img src={img} alt={`${project.title} screenshot ${index + 1}`} />
          </div>
        ))}
      </Slider>

      {/* Description */}
      <section className="section-block">
        <h2 className="section-heading">📖 Description</h2>
        <p className="project-description">{project.description}</p>
      </section>

      {/* Features */}
      {project.features && (
        <section className="section-block">
          <h2 className="section-heading">✨ Features</h2>
          <ul>
            {project.features.map((f, idx) => (
              <li key={idx}>{f}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Setup */}
      {project.setup && (
        <section className="section-block">
          <h2 className="section-heading">⚙️ Setup</h2>
          <ul>
            {project.setup.map((s, idx) => (
              <li key={idx}>{s}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Usage */}
      {project.usage && (
        <section className="section-block">
          <h2 className="section-heading">🚀 Usage</h2>
          <p>{project.usage}</p>
        </section>
      )}

      {/* Highlights */}
      {project.highlights && (
        <section className="section-block">
          <h2 className="section-heading">🌟 Highlights</h2>
          <ul>
            {project.highlights.map((h, idx) => (
              <li key={idx}>{h}</li>
            ))}
          </ul>
        </section>
      )}

            {/* TechStack */}
      {project.Model && (
        <section className="section-block">
          <h2 className="section-heading">🧠 Model</h2>
          <ul>
            {project.Workflow.map((h, idx) => (
              <li key={idx}>{h}</li>
            ))}
          </ul>
        </section>
      )}

                  {/* TechStack */}
      {project.Vision && (
        <section className="section-block">
          <h2 className="section-heading">🎯 Vision</h2>
          <ul>
            {project.Vision.map((h, idx) => (
              <li key={idx}>{h}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Tech Stack */}
      <section className="section-block">
        <h2 className="section-heading">🛠 Tech Stack</h2>
        <div className="tech-stack">
          {project.tech.map((t, idx) => (
            <span key={idx} className="tech-pill">
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* Buttons */}
      <div className="project-actions">
        <a href={project.github} target="_blank" rel="noreferrer" className="btn">
          View on GitHub
        </a>
        <Link to="/" className="btn back-btn">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default ProjectDetails;
