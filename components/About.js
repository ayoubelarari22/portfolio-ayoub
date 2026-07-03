import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <section className="section" id="apropos">
      <Reveal className="section-head">
        <span className="tag">01 — À propos</span>
        <h2>Un développeur polyvalent à votre service</h2>
      </Reveal>
      <div className="about-grid">
        <Reveal className="about-text">
          <p>
            Rigoureux, polyvalent et doté d&apos;un excellent sens relationnel, je
            m&apos;appuie sur une solide formation scientifique et informatique pour
            proposer un support technique et humain de qualité.
          </p>
          <p>
            Fort d&apos;expériences dans la <strong>gestion de bases de données</strong>, la{" "}
            <strong>coordination d&apos;équipes</strong> et le{" "}
            <strong>développement web full stack</strong>, je conçois des sites clairs,
            efficaces et adaptés à vos objectifs.
          </p>
          <ul className="about-list">
            <li>🎓 Licence en Informatique Fondamentale — Université Ibn Tofail, Kénitra</li>
            <li>💻 Formation Full Stack React / Java Spring Boot</li>
            <li>📍 Basé à Kénitra, disponible à distance partout</li>
          </ul>
        </Reveal>
        <Reveal className="about-card">
          <div className="about-card-inner">
            <div className="avatar">AE</div>
            <h3>Ayoub El arari</h3>
            <p className="about-card-role">Développeur Web Full Stack</p>
            <ul className="about-contact">
              <li>✉️ ayoubelarari46@gmail.com</li>
              <li>📱 +212 625 405 369</li>
              <li>🌍 Kénitra, Maroc</li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
