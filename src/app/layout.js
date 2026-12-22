import Script from "next/script";
import "./globals.css";
import "./smn-design.css";
import AppLayoutWrapper from "./components/AppLayoutWrapper";

const OG_IMAGE = "https://www.smnextgen.com/images/og-sm-nextgen.png";

export const metadata = {
  title: "SM NextGen | Business Growth Partner – Strategy, Marketing & Technology",
  description:
    "SM NextGen is your complete business growth partner, connecting business strategy, marketing, branding, technology, AI and automation to help businesses grow.",
  metadataBase: new URL("https://www.smnextgen.com"),
  alternates: {
    canonical: "https://www.smnextgen.com",
  },
  openGraph: {
    title: "SM NextGen — Your Complete Business Growth Partner",
    description:
      "Build stronger brands. Create smarter systems. Grow better businesses. Strategy, marketing, technology, AI and automation connected for growth.",
    url: "https://www.smnextgen.com",
    siteName: "SM NextGen",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "SM NextGen — Your Complete Business Growth Partner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SM NextGen — Your Complete Business Growth Partner",
    description:
      "Build stronger brands. Create smarter systems. Grow better businesses.",
    images: [OG_IMAGE],
  },
};

export default function RootLayout({ children }) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-5XKC6PDL";

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Sync initial theme cleanly before hydration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("smn-theme")||localStorage.getItem("theme");if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);if(t==="dark")document.documentElement.classList.add("dark");else document.documentElement.classList.remove("dark");}catch(e){}})();`,
          }}
        />

        {/* Google Tag Manager (GTM-5XKC6PDL — Meta Pixel & GA4) */}
        {gtmId && (
          <Script id="gtm-script" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
        )}

        {/* Google Fonts: Poppins 400/500/600/700 */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />

        {/* Structured Data: Organization, LocalBusiness & ProfessionalService */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.smnextgen.com/#organization",
                  name: "SM NextGen",
                  url: "https://www.smnextgen.com",
                  logo: "https://www.smnextgen.com/images/logo.png",
                  image: OG_IMAGE,
                  email: "info@smnextgen.com",
                  telephone: "+917073538077",
                  description:
                    "Your Complete Business Growth Partner. Build stronger brands. Create smarter systems. Grow better businesses.",
                  sameAs: [
                    "https://www.linkedin.com/company/109211431",
                    "https://www.instagram.com/smnextgen/",
                    "https://www.youtube.com/@smnextgen",
                  ],
                },
                {
                  "@type": ["LocalBusiness", "ProfessionalService"],
                  "@id": "https://www.smnextgen.com/#localbusiness",
                  name: "SM NextGen",
                  image: OG_IMAGE,
                  logo: "https://www.smnextgen.com/images/logo.png",
                  telephone: "+91 70735 38077",
                  email: "info@smnextgen.com",
                  url: "https://www.smnextgen.com",
                  priceRange: "$$",
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "HPPQ+Q5V, Sunderwas, Ganapati Nagar",
                    addressLocality: "Udaipur",
                    addressRegion: "Rajasthan",
                    postalCode: "313001",
                    addressCountry: "IN",
                  },
                  areaServed: [
                    { "@type": "City", name: "Udaipur" },
                    { "@type": "State", name: "Rajasthan" },
                    { "@type": "Country", name: "India" },
                  ],
                  sameAs: [
                    "https://www.linkedin.com/company/109211431",
                    "https://www.instagram.com/smnextgen/",
                    "https://www.youtube.com/@smnextgen",
                  ],
                  serviceType: [
                    "Growth Strategy & Positioning",
                    "Marketing & Demand Generation",
                    "Conversion & Digital Experience",
                    "AI & Business Automation",
                    "Data & Intelligence",
                  ],
                },
              ],
            }),
          }}
        />
      </head>
      <body className="smn-site antialiased overflow-x-clip">
        {/* Google Tag Manager (noscript) */}
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}

        <AppLayoutWrapper>{children}</AppLayoutWrapper>

        {/* Metricool Tracking Pixel */}
        <img
          src="https://tracker.metricool.com/c3po.jpg?hash=60d0bd7bcdaa5c5717c3be93f2864e9f"
          alt=""
          style={{ display: "none" }}
        />
      </body>
    </html>
  );
}
