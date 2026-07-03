import { Poppins, Space_Grotesk } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space",
  display: "swap",
});

export const metadata = {
  title: "Ayoub El arari — Développeur Web Full Stack",
  description:
    "Ayoub El arari, développeur web full stack à Kénitra. Je crée des sites web modernes, rapides et responsives pour les commerces et entreprises.",
  keywords: ["développeur web", "React", "Next.js", "site web", "Kénitra", "Maroc", "freelance"],
  openGraph: {
    title: "Ayoub El arari — Développeur Web Full Stack",
    description: "Je crée des sites web modernes pour les commerces et entreprises.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={`${poppins.variable} ${spaceGrotesk.variable}`}>{children}</body>
    </html>
  );
}
