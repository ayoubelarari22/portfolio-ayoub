export const metadata = {
  title: "Studio Élégance — Salon de beauté (Démo)",
  description: "Exemple de site web pour salon de coiffure et beauté, réalisé par Ayoub El arari.",
};

const SERVICES = [
  { emoji: "✂️", title: "Coupe & Coiffure", desc: "Coupe femme/homme, brushing, mise en forme.", price: "dès 60 DH" },
  { emoji: "🎨", title: "Coloration", desc: "Balayage, mèches, couleur sur-mesure.", price: "dès 150 DH" },
  { emoji: "💅", title: "Manucure & Pédicure", desc: "Soin des ongles, vernis semi-permanent.", price: "dès 80 DH" },
  { emoji: "💆‍♀️", title: "Soins visage", desc: "Nettoyage, hydratation, éclat.", price: "dès 120 DH" },
  { emoji: "👰", title: "Maquillage mariée", desc: "Mise en beauté pour votre grand jour.", price: "dès 400 DH" },
  { emoji: "✨", title: "Épilation", desc: "À la cire ou au fil, tout le corps.", price: "dès 40 DH" },
];

export default function SalonDemo() {
  return (
    <div className="demo-page theme-salon">
      <a href="/#realisations" className="demo-back">← Retour au portfolio</a>
      <span className="demo-ribbon">Démo — par Ayoub</span>

      <header className="d-hero">
        <nav className="d-nav">
          <span className="d-logo">Studio Élégance</span>
          <div className="d-nav-links">
            <a href="#services">Services</a>
            <a href="#pourquoi">Le salon</a>
            <a href="#contact">Rendez-vous</a>
          </div>
        </nav>
        <p className="d-eyebrow">Coiffure · Beauté · Bien-être</p>
        <h1>Révélez votre beauté naturelle</h1>
        <p>
          Un salon moderne où experts et passionnés prennent soin de vous dans une
          ambiance élégante et relaxante.
        </p>
        <div className="d-hero-actions">
          <a href="#contact" className="d-btn d-btn-primary">Prendre rendez-vous</a>
          <a href="#services" className="d-btn d-btn-outline">Nos prestations</a>
        </div>
      </header>

      <section className="d-section" id="services">
        <div className="d-head">
          <span className="d-tag">Nos prestations</span>
          <h2>Des services pour toutes vos envies</h2>
          <p>Une équipe de professionnels à votre écoute pour sublimer votre style.</p>
        </div>
        <div className="d-grid">
          {SERVICES.map((s) => (
            <div className="d-card" key={s.title}>
              <div className="d-emoji">{s.emoji}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="d-price">{s.price}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="d-section soft" id="pourquoi">
        <div className="d-inner">
          <div className="d-head">
            <span className="d-tag">Pourquoi nous</span>
            <h2>Votre satisfaction, notre priorité</h2>
          </div>
          <div className="d-features">
            <div className="d-feature">
              <div className="d-emoji">👩‍🎨</div>
              <h3>Experts qualifiés</h3>
              <p>Une équipe formée aux dernières tendances.</p>
            </div>
            <div className="d-feature">
              <div className="d-emoji">🧴</div>
              <h3>Produits premium</h3>
              <p>Des marques professionnelles de qualité.</p>
            </div>
            <div className="d-feature">
              <div className="d-emoji">📅</div>
              <h3>RDV en ligne</h3>
              <p>Réservez en quelques clics, quand vous voulez.</p>
            </div>
            <div className="d-feature">
              <div className="d-emoji">💖</div>
              <h3>Ambiance cosy</h3>
              <p>Un moment de détente rien que pour vous.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="d-cta">
        <h2>Offrez-vous un moment de beauté</h2>
        <p>Réservez votre rendez-vous dès aujourd&apos;hui</p>
        <a href="#contact" className="d-btn d-btn-accent">💬 Réserver sur WhatsApp</a>
      </section>

      <section className="d-section" id="contact">
        <div className="d-head">
          <span className="d-tag">Contact</span>
          <h2>Venez nous rencontrer</h2>
        </div>
        <div className="d-contact-grid">
          <div className="d-info-card">
            <h3>Horaires</h3>
            <ul>
              <li><span>Lun – Sam</span> <span>9h – 20h</span></li>
              <li><span>Dimanche</span> <span>Fermé</span></li>
            </ul>
          </div>
          <div className="d-info-card">
            <h3>Adresse</h3>
            <ul>
              <li>📍 Rue de la Liberté, Kénitra</li>
              <li>📞 06 00 00 00 00</li>
              <li>✉️ contact@studioelegance.ma</li>
            </ul>
          </div>
          <div className="d-info-card">
            <h3>Réseaux</h3>
            <ul>
              <li>📷 Instagram @studio.elegance</li>
              <li>👍 Facebook Studio Élégance</li>
            </ul>
          </div>
        </div>
      </section>

      <footer className="d-footer">
        <strong>Studio Élégance</strong> — Salon de coiffure & beauté · Kénitra
        <div className="d-foot-note">
          Site de démonstration créé par Ayoub El arari — Développeur Web
        </div>
      </footer>
    </div>
  );
}
