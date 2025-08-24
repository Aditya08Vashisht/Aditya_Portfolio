import React from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import ART from "./assets/GIRL_ART.jpg";
import ART2 from "./assets/ART2.jpg";
import ART4 from "./assets/ART4.jpg";
import ART5 from "./assets/ART5.jpg";
import swim from "./assets/swimming.png";
import osho1 from "./assets/osho_speaking.jpg";
import dosto from "./assets/dosto1.png";
import exist from "./assets/Osho's_existence.jpeg";
import sigmond from "./assets/frued.webp";

// Hobby Data
const hobbies = [
  {
  title: "🎨 Art & Sketching",
  description: [
    "Art for me is meditation with a pencil — it allows me to express emotions and ideas beyond words.",
    "I often sketch portraits and minimalistic designs, blending realism with symbolic elements.",
  ],
  images: [ART, ART2, ART4, ART5],
  highlights: [
    "Focus on pencil sketches and freehand drawing.",
    "Inspired by human emotions, nature, and abstract ideas.",
    "A practice that sharpens focus, patience, and creativity."
  ],
  },
  {
    title: "🏋️ Fitness & Swimming",
    description: [
      "Maintaining discipline, health, and balance through regular workouts and Swimming.",
      "I view fitness as not only physical but also mental resilience training.",
    ],
    images: [swim],
    highlights: [
      "Daily strength training and running routine.",
      "Helps improve focus and productivity.",
    ],
  },
  {
    title: "📚 Philosophy Reading",
    description: [
      "Exploring the profound works of Dostoevsky, Nietzsche, Freud, and Osho.",
      "Helps me understand the depth of human psychology, meaning, and consciousness.",
    ],
    images: [osho1, dosto, exist, sigmond],
    highlights: [
      "Regularly read and reflect on philosophical texts.",
      "Applies insights to everyday life and professional growth.",
    ],
  },
];

export default function Hobbies() {
  // Slider settings
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    adaptiveHeight: true,
  };

  return (
    <div className="project-details">
      <h1 className="project-title">🌟 My Hobbies</h1>

      {hobbies.map((hobby, idx) => (
        <div key={idx} className="hobby-details">
          {/* Image Carousel */}
          <Slider {...settings} className="project-slider">
            {hobby.images.map((img, i) => (
              <div key={i} className="slide">
                <img src={img} alt={`${hobby.title} ${i + 1}`} />
              </div>
            ))}
          </Slider>

          {/* Description */}
          <section className="section-block">
            <h2 className="section-heading">{hobby.title}</h2>
            {hobby.description.map((d, i) => (
              <p key={i} className="project-description">{d}</p>
            ))}
          </section>
          {/* Highlights */}
          {hobby.highlights && (
            <section className="section-block">
              <h3 className="section-heading">✨ Highlights</h3>
              <ul>
                {hobby.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      ))}

      {/* Back Button */}
      <div className="project-actions">
        <Link to="/" className="btn back-btn">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
