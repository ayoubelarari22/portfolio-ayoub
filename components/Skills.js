import Reveal from "@/components/Reveal";

const SKILLS = [
  {
    icon: "🎨",
    title: "Frontend",
    desc: "React.js, Next.js, HTML5, CSS3, JavaScript",
    chips: ["React", "Next.js", "HTML5", "CSS3", "JS"],
  },
  {
    icon: "⚙️",
    title: "Backend",
    desc: "Java Spring Boot, Python, C",
    chips: ["Spring Boot", "Java", "Python", "C"],
  },
  {
    icon: "🗄️",
    title: "Bases de données",
    desc: "Conception & gestion sécurisée",
    chips: ["MySQL", "PL/SQL"],
  },
  {
    icon: "🛠️",
    title: "Outils & Systèmes",
    desc: "Versioning, Linux, débogage",
    chips: ["Git", "GitLab", "Linux"],
  },
];

export default function Skills() {
  return (
    <section className="section section-alt" id="competences">
      <div className="inner">
        <Reveal className="section-head">
          <span className="tag">02 — Compétences</span>
          <h2>Ce que je maîtrise</h2>
        </Reveal>
        <div className="skills-grid">
          {SKILLS.map((s) => (
            <Reveal className="skill-card" key={s.title}>
              <div className="skill-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="chips">
                {s.chips.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
