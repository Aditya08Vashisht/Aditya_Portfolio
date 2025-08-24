import React from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick"; // ✅ use same gallery slider
import Msit from "./assets/certificate_rec.jpg";
import Msit2 from "./assets/Msit_conf.jpg";
import ICICC from "./assets/Aditya_ICICC.jpg";
import ICASW from "./assets/ICASW_conference1.jpeg";
import ICASW2 from "./assets/ICASW_conference2.jpg";

// Research Papers Data
const researchPapers = [
  {
    title: "From Satellites to Supercomputers: Modern  Approaches to Weather Forecasting",
    images: [Msit, Msit2], // gallery support
    journal: "National Conference Journal",
    Date: "11th-Nov-2024",
    description:
      "Review paper on how AI can affect Weather forecasting",
  },
  {
    title: "TweetScope: Unlocking Sentiment Insights with Machine Learning and Deep Learning Synergy",
    images: [ICICC],
    journal: "ICICC-Springer-2025",
    Date: "14th-Feb-2025",
    description:
      "Research Public Sentiments via tweets analysis from Twitter.",
  },
    {
    title: "Future-Proofing India’s Water Resources: AI Solutions for Climate Adaptation",
    images: [ICASW, ICASW2],
    journal: "ICASW-Springer-2025",
    Date: "19 & 20th-Mar-2025",
    description:
      "Research work for India's water preserving resources via Artificial Intelligence.",
  },
];

// Slider settings (same as ProjectDetails.js)
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: true,
  adaptiveHeight: true,
};

export default function Research() {
  return (
    <div className="research-container">
      <h1>Research Work & Conferences</h1>
      <div className="research-list">
        {researchPapers.map((paper, index) => (
          <div key={index} className="research-card">
            
            {/* Image Carousel for Research Paper */}
            <Slider {...settings} className="research-slider">
              {paper.images.map((img, idx) => (
                <div key={idx} className="slide">
                  <img src={img} alt={`${paper.title} screenshot ${idx + 1}`} />
                </div>
              ))}
            </Slider>

            {/* Info */}
            <h2>{paper.title}</h2>
            <h3>{paper.journal}</h3>
            <p><strong>Date:</strong> {paper.Date}</p>
            <p>{paper.description}</p>
          </div>
        ))}
      </div>
      <br></br>
      <br></br>
      <Link to="/" className="btn back-btn">
        ← Back to Home
      </Link>
    </div>
  );
}
