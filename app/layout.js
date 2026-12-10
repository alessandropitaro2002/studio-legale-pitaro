import "./globals.css";
import { PrivacyProvider, PrivacySettingsButton } from "./privacy-controls";

export const metadata = {
  metadataBase: new URL("https://www.studiolegalepitaro.it"),
  title: "Studio Legale Giuseppe Pitaro | Avvocato a Catanzaro",
  description:
    "Studio Legale Giuseppe Pitaro a Catanzaro. Assistenza e consulenza legale con oltre 30 anni di esperienza in diritto amministrativo, civile, del lavoro, appalti pubblici e patrocinio in Cassazione.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Studio Legale Giuseppe Pitaro | Avvocato a Catanzaro",
    description:
      "Assistenza e consulenza legale a Catanzaro con oltre 30 anni di esperienza.",
    url: "https://www.studiolegalepitaro.it/",
    siteName: "Studio Legale Giuseppe Pitaro",
    locale: "it_IT",
    type: "website",
    images: [
      {
        url: "https://www.studiolegalepitaro.it/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Studio Legale Giuseppe Pitaro",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Studio Legale Giuseppe Pitaro | Avvocato a Catanzaro",
    description:
      "Assistenza e consulenza legale a Catanzaro con oltre 30 anni di esperienza.",
    images: ["https://www.studiolegalepitaro.it/og-image.jpg"],
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  url: "https://www.studiolegalepitaro.it/",
  name: "Studio Legale Giuseppe Pitaro",
  alternateName: "Studio Legale Pitaro",
};
const legalServiceJsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "@id": "https://www.studiolegalepitaro.it/#studio-legale",
  name: "Studio Legale Giuseppe Pitaro",
  alternateName: "Studio Legale Pitaro",
  url: "https://www.studiolegalepitaro.it/",
  image: "https://www.studiolegalepitaro.it/og-image.jpg",
  telephone: "+39335286550",
  email: "segreteria@studiolegalepitaro.it",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Via Francesco Acri, 88",
    postalCode: "88100",
    addressLocality: "Catanzaro",
    addressRegion: "Calabria",
    addressCountry: "IT"
  },
  areaServed: [
    "Catanzaro",
    "Calabria",
    "Provincia di Catanzaro"
  ],
  founder: {
    "@type": "Person",
    name: "Giuseppe Pitaro",
    jobTitle: "Avvocato"
  },
  knowsAbout: [
    "Diritto amministrativo",
    "Ricorsi TAR",
    "Appalti pubblici",
    "Diritto civile",
    "Diritto del lavoro",
    "Patrocinio in Cassazione"
  ],
  sameAs: [
    "https://share.google/tKmI4ca2uHOo2NLVG",
    "https://www.consiglionazionaleforense.it/",
    "https://www.linkedin.com/in/giuseppe-pitaro-07916a318/"
  ]
};
export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(legalServiceJsonLd) }}
        />
        <PrivacyProvider>
          {children}

        <footer
          aria-label="Dati professionali"
          className="border-t border-white/10 bg-[#100d0b] text-[#ddd1c2]"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 pb-24 pt-5 text-sm sm:px-6 md:flex-row md:items-start md:justify-between md:pb-5 lg:px-8">
            <div className="space-y-1">
              <p>Avv. Giuseppe Pitaro · Titolo professionale conseguito in Italia</p>
              <p>Ordine degli Avvocati di Catanzaro</p>
              <p>P. IVA 02024040798</p>
            </div>

            <div className="flex flex-col gap-1">
              <a
                href="https://www.gazzettaufficiale.it/eli/id/2026/11/25/26G00237/sg"
                className="underline underline-offset-4 hover:text-white"
              >
                Ordinamento forense (d.lgs. 216/2026)
              </a>
              <a
                href="https://www.consiglionazionaleforense.it/documents/20182/40227/NUOVO+CODICE+DEONTOLOGICO+FORENSE++-+agg.+2026.pdf/8abe438b-a6fd-b8a6-9009-abaf35005f7b?t=1775579120221"
                className="underline underline-offset-4 hover:text-white"
              >
                Codice deontologico forense
              </a>
              <PrivacySettingsButton />
            </div>
          </div>
        </footer>

        </PrivacyProvider>
      </body>
    </html>
  );
}
