"use client";

import { useEffect, useRef, useState } from "react";

const ROLES = [
  "Développeur Web Full Stack",
  "Sites web pour commerces",
  "React · Next.js · Java Spring Boot",
  "Rapide, moderne, responsive",
];

export default function Hero() {
  const [text, setText] = useState("");
  const state = useRef({ roleIndex: 0, charIndex: 0, deleting: false });

  useEffect(() => {
    let timeout;
    function loop() {
      const s = state.current;
      const current = ROLES[s.roleIndex];
      if (!s.deleting) {
        s.charIndex += 1;
        setText(current.slice(0, s.charIndex));
        if (s.charIndex === current.length) {
          s.deleting = true;
          timeout = setTimeout(loop, 1800);
          return;
        }
      } else {
        s.charIndex -= 1;
        setText(current.slice(0, s.charIndex));
        if (s.charIndex === 0) {
          s.deleting = false;
          s.roleIndex = (s.roleIndex + 1) % ROLES.length;
        }
      }
      timeout = setTimeout(loop, s.deleting ? 45 : 90);
    }
    loop();
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="hero" id="accueil">
      <div className="hero-bg"></div>
      <div className="hero-content">
        <p className="hero-hi">👋 Bonjour, je suis</p>
        <h1 className="hero-name">Ayoub El arari</h1>
        <h2 className="hero-role">
          <span>{text}</span>
          <span className="cursor-blink">|</span>
        </h2>
        <p className="hero-tagline">
          Je crée des <strong>sites web modernes, rapides et sur-mesure</strong> pour
          les commerces et entreprises qui veulent briller en ligne.
        </p>
        <div className="hero-actions">
          <a href="#contact" className="btn btn-primary">
            Discutons de votre projet
          </a>
          <a href="#realisations" className="btn btn-ghost">
            Voir mes réalisations
          </a>
        </div>
        <div className="hero-stats">
          <div>
            <strong>Full&nbsp;Stack</strong>
            <span>React & Java</span>
          </div>
          <div>
            <strong>7 jours</strong>
            <span>Livraison rapide</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>Responsive mobile</span>
          </div>
        </div>
      </div>
      <a href="#apropos" className="scroll-down" aria-label="Défiler">
        ↓
      </a>
    </section>
  );
}
