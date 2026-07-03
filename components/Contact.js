"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";

// Cle publique Web3Forms (concue pour etre utilisee cote client).
// Les emails arrivent sur : ayoubelarari46@gmail.com
// Pour la changer un jour : remplace simplement la valeur ci-dessous.
const WEB3FORMS_KEY = "4e4b15a2-d5ae-4614-8aca-50e09e4cdeec";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | ok | err
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      setStatus("err");
      setErrorMsg("Merci de remplir le nom, l'email et le message.");
      return;
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Nouveau message de ${name} — Portfolio`,
          from_name: "Portfolio Ayoub",
          name,
          email,
          telephone: phone || "Non renseigné",
          message,
        }),
      });
      const result = await res.json();
      if (result.success) {
        setStatus("ok");
        form.reset();
      } else {
        setStatus("err");
        setErrorMsg(result.message || "Une erreur est survenue.");
      }
    } catch {
      setStatus("err");
      setErrorMsg("Impossible d'envoyer le message. Vérifiez votre connexion.");
    }
  }

  return (
    <section className="section section-cta" id="contact">
      <Reveal className="cta-box">
        <h2>Prêt à lancer votre site web ?</h2>
        <p>Parlez-moi de votre projet. Réponse rapide, devis gratuit.</p>

        <form className="contact-form" onSubmit={handleSubmit}>
          {status === "ok" && (
            <div className="form-msg ok">
              ✅ Merci ! Votre message a bien été envoyé. Je vous réponds très vite.
            </div>
          )}
          {status === "err" && <div className="form-msg err">❌ {errorMsg}</div>}

          <div className="form-row">
            <div className="field">
              <label htmlFor="name">Nom</label>
              <input id="name" name="name" type="text" placeholder="Votre nom" required />
            </div>
            <div className="field">
              <label htmlFor="phone">Téléphone (optionnel)</label>
              <input id="phone" name="phone" type="tel" placeholder="06 12 34 56 78" />
            </div>
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="vous@exemple.com" required />
          </div>

          <div className="field">
            <label htmlFor="message">Votre projet</label>
            <textarea
              id="message"
              name="message"
              placeholder="Décrivez votre besoin (type de site, activité, délai...)"
              required
            ></textarea>
          </div>

          <button type="submit" className="btn btn-whatsapp form-submit" disabled={status === "sending"}>
            {status === "sending" ? "Envoi en cours..." : "✉️ Envoyer ma demande"}
          </button>

          <p className="form-alt">
            Ou contactez-moi directement sur{" "}
            <a
              href="https://wa.me/212625405369?text=Bonjour%20Ayoub%2C%20je%20souhaite%20un%20site%20web"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </p>
        </form>
      </Reveal>
    </section>
  );
}
