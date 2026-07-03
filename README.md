# Portfolio — Ayoub El arari (Next.js)

Site portfolio personnel (Développeur Web Full Stack) construit avec **Next.js + React**.
Inclut un **formulaire de contact** qui envoie un vrai email à `ayoubelarari46@gmail.com`.

## 📂 Structure du projet

```
portfolio-ayoub/
├── app/
│   ├── layout.js            → mise en page globale + polices
│   ├── page.js              → assemble toutes les sections
│   ├── globals.css          → tout le design (couleurs, responsive)
│   └── api/contact/route.js → reçoit le formulaire et envoie l'email
├── components/
│   ├── Navbar.js            → menu (avec version mobile)
│   ├── Hero.js              → accueil animé (effet machine à écrire)
│   ├── About.js             → à propos
│   ├── Skills.js            → compétences
│   ├── Projects.js          → réalisations (dont El ARARI TOURS)
│   ├── Contact.js           → formulaire de contact
│   ├── Footer.js            → pied de page
│   └── Reveal.js            → animation d'apparition au scroll
├── package.json
├── next.config.mjs
├── .env.local.example       → modèle pour la clé email
└── README.md
```

## ✅ ÉTAPE 1 — Installer (une seule fois)

Ouvre **PowerShell** dans le dossier du projet et lance :

```powershell
cd C:\Users\INFO\portfolio-ayoub
npm install
```

> Il faut avoir **Node.js** installé (https://nodejs.org — version LTS).

## ✅ ÉTAPE 2 — L'email est déjà configuré

Le formulaire utilise **Web3Forms** (gratuit) et envoie les messages directement à
**ayoubelarari46@gmail.com**. La clé est déjà en place dans `components/Contact.js`
(variable `WEB3FORMS_KEY`) — rien à faire.

> Pour changer la clé un jour : modifie la valeur de `WEB3FORMS_KEY` en haut de
> `components/Contact.js`.

## ✅ ÉTAPE 3 — Lancer en local (voir le site)

```powershell
npm run dev
```

Puis ouvre **http://localhost:3000** dans ton navigateur.
Le site se recharge automatiquement quand tu modifies un fichier.

## ✅ ÉTAPE 4 — Mettre en ligne gratuitement (Vercel)

Vercel est le créateur de Next.js — c'est le plus simple et gratuit.

1. Crée un compte sur **https://vercel.com** (connexion avec GitHub conseillée)
2. Mets ton projet sur **GitHub** (dépôt privé ou public)
3. Sur Vercel : **Add New → Project → Import** ton dépôt
4. Clique **Deploy** → ton site est en ligne sur `https://ton-projet.vercel.app`

> Le formulaire fonctionne directement en ligne (la clé est dans le code) — rien à configurer sur Vercel.

## ✏️ Personnaliser rapidement

| Ce que tu veux changer | Fichier |
|------------------------|---------|
| Numéro WhatsApp | `components/Contact.js` et `components/Hero.js` (cherche `212625405369`) |
| Couleurs | `app/globals.css` → section `:root` en haut |
| Tes projets / réalisations | `components/Projects.js` (tableau `PROJECTS`) |
| Compétences | `components/Skills.js` (tableau `SKILLS`) |
| Textes | dans chaque composant `components/*.js` |

## ✅ Rappel du plan freelance

- [x] **Étape 1** — Site portfolio (Next.js + email) ✔
- [ ] **Étape 2** — Ajouter d'autres démos / vrais projets clients
- [ ] **Étape 3** — Mettre en ligne sur Vercel
- [ ] **Étape 4** — Créer les profils freelance (ComeUp, Fiverr, Malt)
- [ ] **Étape 5** — Prospecter 30 commerces à Kénitra
- [ ] **Étape 6** — Signer et livrer le 1er client

---

Créé avec ❤️ pour lancer l'activité freelance d'Ayoub.
