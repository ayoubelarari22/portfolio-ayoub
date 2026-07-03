export const metadata = {
  title: "Dentacare — Clinique dentaire (Démo)",
  description: "Exemple de site web pour clinique / cabinet dentaire, réalisé par Ayoub El arari.",
};

const SOINS = [
  { emoji: "🦷", title: "Soins généraux", desc: "Détartrage, caries, prévention." },
  { emoji: "✨", title: "Blanchiment", desc: "Un sourire plus éclatant en une séance." },
  { emoji: "🔧", title: "Orthodontie", desc: "Bagues et gouttières pour tous les âges." },
  { emoji: "🦴", title: "Implants", desc: "Remplacement durable des dents manquantes." },
  { emoji: "👶", title: "Dentisterie enfant", desc: "Un accompagnement doux et rassurant." },
  { emoji: "🚑", title: "Urgences", desc: "Prise en charge rapide en cas de douleur." },
];

export default function CliniqueDemo() {
  return (
    <div className="demo-page theme-clinic">
      <a href="/#realisations" className="demo-back">← Retour au portfolio</a>
      <span className="demo-ribbon">Démo — par Ayoub</span>

      <header className="d-hero">
        <nav className="d-nav">
          <span className="d-logo">Dentacare</span>
          <div className="d-nav-links">
            <a href="#soins">Nos soins</a>
            <a href="#pourquoi">La clinique</a>
            <a href="#contact">Rendez-vous</a>
          </div>
        </nav>
        <p className="d-eyebrow">Clinique dentaire · Kénitra</p>
        <h1>Votre sourire entre de bonnes mains</h1>
        <p>
          Une équipe dentaire moderne et bienveillante, équipée des dernières
          technologies pour des soins sans stress.
        </p>
        <div className="d-hero-actions">
          <a href="#contact" className="d-btn d-btn-primary">Prendre rendez-vous</a>
          <a href="#soins" className="d-btn d-btn-outline">Nos soins</a>
        </div>
      </header>

      <section className="d-section" id="soins">
        <div className="d-head">
          <span className="d-tag">Nos soins</span>
          <h2>Une prise en charge complète</h2>
          <p>Des soins adaptés à toute la famille, dans un cadre hygiénique et rassurant.</p>
        </div>
        <div className="d-grid">
          {SOINS.map((s) => (
            <div className="d-card" key={s.title}>
              <div className="d-emoji">{s.emoji}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="d-section soft" id="pourquoi">
        <div className="d-inner">
          <div className="d-head">
            <span className="d-tag">Pourquoi nous</span>
            <h2>Des patients en confiance</h2>
          </div>
          <div className="d-features">
            <div className="d-feature">
              <div className="d-emoji">🩺</div>
              <h3>Dentistes diplômés</h3>
              <p>Une équipe expérimentée et à l&apos;écoute.</p>
            </div>
            <div className="d-feature">
              <div className="d-emoji">🔬</div>
              <h3>Équipement moderne</h3>
              <p>Technologies de pointe pour votre confort.</p>
            </div>
            <div className="d-feature">
              <div className="d-emoji">🧼</div>
              <h3>Hygiène stricte</h3>
              <p>Stérilisation et protocoles rigoureux.</p>
            </div>
            <div className="d-feature">
              <div className="d-emoji">💳</div>
              <h3>Paiement flexible</h3>
              <p>Facilités de paiement et conventions.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="d-cta">
        <h2>Prenez soin de votre sourire</h2>
        <p>Consultation et devis gratuits · Réponse rapide</p>
        <a href="#contact" className="d-btn d-btn-accent">📞 Prendre rendez-vous</a>
      </section>

      <section className="d-section" id="contact">
        <div className="d-head">
          <span className="d-tag">Contact</span>
          <h2>Nous contacter</h2>
        </div>
        <div className="d-contact-grid">
          <div className="d-info-card">
            <h3>Horaires</h3>
            <ul>
              <li><span>Lun – Ven</span> <span>9h – 19h</span></li>
              <li><span>Samedi</span> <span>9h – 14h</span></li>
              <li><span>Dimanche</span> <span>Urgences</span></li>
            </ul>
          </div>
          <div className="d-info-card">
            <h3>Adresse</h3>
            <ul>
              <li>📍 Boulevard Hassan II, Kénitra</li>
              <li>📞 06 00 00 00 00</li>
              <li>✉️ contact@dentacare.ma</li>
            </ul>
          </div>
          <div className="d-info-card">
            <h3>Rendez-vous rapide</h3>
            <ul>
              <li>Réservez par téléphone ou WhatsApp.</li>
            </ul>
            <a href="#" className="d-btn d-btn-primary" style={{ marginTop: 12 }}>💬 WhatsApp</a>
          </div>
        </div>
      </section>

      <footer className="d-footer">
        <strong>Dentacare</strong> — Clinique dentaire · Kénitra
        <div className="d-foot-note">
          Site de démonstration créé par Ayoub El arari — Développeur Web
        </div>
      </footer>
    </div>
  );
}
