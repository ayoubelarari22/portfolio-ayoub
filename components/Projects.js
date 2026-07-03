import Reveal from "@/components/Reveal";

const PROJECTS = [
  {
    emoji: "🌍",
    thumb: "thumb-arari",
    live: true,
    title: "El ARARI TOURS",
    desc: "Site réel d'une agence de voyages au Maroc : circuits Nord, Méditerranée et Sud, offres vedettes, réservation et contact WhatsApp, interface bilingue arabe/français.",
    chips: ["Site en ligne", "Réservation", "Responsive"],
    link: "https://www.elararitours.com/fr",
    linkLabel: "Visiter le site en ligne →",
  },
  {
    emoji: "🍽️",
    thumb: "thumb-resto",
    title: "Restaurant — Le Jardin",
    desc: "Site vitrine avec menu, présentation du lieu, horaires et réservation.",
    chips: ["Vitrine", "Menu", "Réservation"],
    link: "/demos/restaurant",
    linkLabel: "Voir la démo →",
  },
  {
    emoji: "💇",
    thumb: "thumb-salon",
    title: "Salon de beauté — Studio Élégance",
    desc: "Présentation des services, tarifs et prise de rendez-vous en ligne.",
    chips: ["Services", "Tarifs", "RDV"],
    link: "/demos/salon",
    linkLabel: "Voir la démo →",
  },
  {
    emoji: "🦷",
    thumb: "thumb-clinic",
    title: "Clinique dentaire — Dentacare",
    desc: "Présentation des soins, équipe, horaires et prise de rendez-vous.",
    chips: ["Soins", "Confiance", "RDV"],
    link: "/demos/clinique",
    linkLabel: "Voir la démo →",
  },
];

export default function Projects() {
  return (
    <section className="section" id="realisations">
      <Reveal className="section-head">
        <span className="tag">03 — Réalisations</span>
        <h2>Des sites pensés pour vos clients</h2>
        <p className="section-sub">
          Un projet réel déjà en ligne, et des exemples de sites que je peux créer pour
          votre activité.
        </p>
      </Reveal>
      <div className="projects-grid">
        {PROJECTS.map((p) => {
          const external = p.link.startsWith("http");
          return (
            <Reveal className="project-card" as="article" key={p.title}>
              <div className={`project-thumb ${p.thumb}`}>
                {p.live && <span className="badge-live">En ligne</span>}
                {p.emoji}
              </div>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="chips">
                  {p.chips.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
                <a
                  href={p.link}
                  className="project-link"
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {p.linkLabel}
                </a>
              </div>
            </Reveal>
          );
        })}
      </div>
      <Reveal className="projects-note" as="p">
        👆 Cliquez sur une démo pour la voir en action. Votre futur site pourrait
        ressembler à ça — ou être 100% sur-mesure.
      </Reveal>
    </section>
  );
}
