import "./globals.css";
import "../style.css";

export const metadata = {
  metadataBase: new URL("https://rulifweb.vercel.app"),
  title: "Rulif Fadria Nirwansyah | Frontend Developer Portfolio",
  description:
    "Personal project portfolio Rulif Fadria Nirwansyah berisi project frontend, QA, tech stack, dan dokumentasi karya.",
  keywords: [
    "Rulif Fadria Nirwansyah",
    "frontend developer",
    "portfolio developer",
    "React",
    "Next.js",
    "Cypress",
    "Playwright",
    "Postman",
    "Bandung"
  ],
  authors: [{ name: "Rulif Fadria Nirwansyah" }],
  openGraph: {
    title: "Rulif Fadria Nirwansyah | Frontend Developer Portfolio",
    description:
      "Personal project portfolio berisi project frontend, QA, tech stack, dan dokumentasi karya.",
    type: "website",
    locale: "id_ID",
    siteName: "Rulif Portfolio",
    images: [
      {
        url: "/assets/desktop-view.png",
        alt: "Preview portfolio Rulif Fadria Nirwansyah"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Rulif Fadria Nirwansyah | Frontend Developer Portfolio",
    description:
      "Personal project portfolio dengan React, Next.js, QA tools, dan karya web pilihan.",
    images: ["/assets/desktop-view.png"]
  }
};

export default function RootLayout({ children }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Rulif Fadria Nirwansyah",
    jobTitle: "Junior Frontend Developer and Software QA",
    sameAs: [
      "https://github.com/rulifcode",
      "https://linkedin.com/in/ruliffadrian",
      "https://www.instagram.com/ruliffadrian"
    ],
    knowsAbout: [
      "Frontend Development",
      "Software Quality Assurance",
      "React",
      "Next.js",
      "Cypress",
      "Playwright",
      "Postman"
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bandung",
      addressCountry: "ID"
    }
  };

  return (
    <html lang="id">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
