export const metadata = {
  title: "Le Jardin — Restaurant (Démo)",
  description: "Exemple de site web pour restaurant, réalisé par Ayoub El arari.",
};

const PLATS = [
  { name: "Tajine de veau aux pruneaux", desc: "Mijoté 3h, amandes grillées", price: "85 DH" },
  { name: "Pastilla au poulet", desc: "Feuilleté croustillant, cannelle", price: "70 DH" },
  { name: "Couscous royal", desc: "Sept légumes, viande & merguez", price: "95 DH" },
  { name: "Grillades mixtes", desc: "Brochettes, kefta, poulet fermier", price: "110 DH" },
  { name: "Salade marocaine", desc: "Tomates, poivrons, herbes fraîches", price: "35 DH" },
  { name: "Pâtisseries maison", desc: "Cornes de gazelle, chebakia", price: "40 DH" },
];

export default function RestaurantDemo() {
  return (
    <div className="demo-page theme-resto">
      <a href="/#realisations" className="demo-back">← Retour au portfolio</a>
      <span className="demo-ribbon">Démo — par Ayoub</span>

      <header className="d-hero">
        <nav className="d-nav">
          <span className="d-logo">Le Jardin</span>
          <div className="d-nav-links">
            <a href="#menu">Menu</a>
            <a href="#pourquoi">Le lieu</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
        <p className="d-eyebrow">Cuisine marocaine authentique</p>
        <h1>Une table où chaque plat raconte une histoire</h1>
        <p>
          Saveurs traditionnelles, produits frais du marché et ambiance chaleureuse au
          cœur de Kénitra.
        </p>
        <div className="d-hero-actions">
          <a href="#contact" className="d-btn d-btn-primary">Réserver une table</a>
          <a href="#menu" className="d-btn d-btn-outline">Voir le menu</a>
        </div>
      </header>

      <section className="d-section" id="menu">
        <div className="d-head">
          <span className="d-tag">Notre carte</span>
          <h2>Les incontournables</h2>
          <p>Une sélection de nos plats les plus appréciés, préparés chaque jour.</p>
        </div>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          {PLATS.map((p) => (
            <div className="d-menu-item" key={p.name}>
              <div>
                <div className="d-mi-name">{p.name}</div>
                <div className="d-mi-desc">{p.desc}</div>
              </div>
              <div className="d-mi-price">{p.price}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="d-section soft" id="pourquoi">
        <div className="d-inner">
          <div className="d-head">
            <span className="d-tag">Pourquoi nous</span>
            <h2>Une expérience, pas seulement un repas</h2>
          </div>
          <div className="d-features">
            <div className="d-feature">
              <div className="d-emoji">🌿</div>
              <h3>Produits frais</h3>
              <p>Sélectionnés chaque matin au marché local.</p>
            </div>
            <div className="d-feature">
              <div className="d-emoji">👨‍🍳</div>
              <h3>Chef expérimenté</h3>
              <p>Recettes traditionnelles transmises de génération en génération.</p>
            </div>
            <div className="d-feature">
              <div className="d-emoji">🎶</div>
              <h3>Ambiance conviviale</h3>
              <p>Terrasse, musique douce et accueil chaleureux.</p>
            </div>
            <div className="d-feature">
              <div className="d-emoji">🚗</div>
              <h3>Livraison</h3>
              <p>Vos plats préférés directement chez vous.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="d-cta">
        <h2>Réservez votre table dès maintenant</h2>
        <p>Ouvert tous les jours de 12h à 23h · Groupes et événements bienvenus</p>
        <a href="#contact" className="d-btn d-btn-accent">📞 Réserver au 06 00 00 00 00</a>
      </section>

      <section className="d-section" id="contact">
        <div className="d-head">
          <span className="d-tag">Contact</span>
          <h2>Nous trouver</h2>
        </div>
        <div className="d-contact-grid">
          <div className="d-info-card">
            <h3>Horaires</h3>
            <ul>
              <li><span>Lun – Ven</span> <span>12h – 23h</span></li>
              <li><span>Samedi</span> <span>12h – 00h</span></li>
              <li><span>Dimanche</span> <span>12h – 23h</span></li>
            </ul>
          </div>
          <div className="d-info-card">
            <h3>Adresse</h3>
            <ul>
              <li>📍 Avenue Mohammed V, Kénitra</li>
              <li>📞 06 00 00 00 00</li>
              <li>✉️ contact@lejardin.ma</li>
            </ul>
          </div>
          <div className="d-info-card">
            <h3>Réservation rapide</h3>
            <ul>
              <li>Réservez par téléphone ou WhatsApp.</li>
            </ul>
            <a href="#" className="d-btn d-btn-primary" style={{ marginTop: 12 }}>💬 WhatsApp</a>
          </div>
        </div>
      </section>

      <footer className="d-footer">
        <strong>Le Jardin</strong> — Restaurant marocain · Kénitra
        <div className="d-foot-note">
          Site de démonstration créé par Ayoub El arari — Développeur Web
        </div>
      </footer>
    </div>
  );
}
