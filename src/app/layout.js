import "./globals.css";
import "./smn-design.css";
import AppLayoutWrapper from "./components/AppLayoutWrapper";

export const metadata = {
  title: "SM NextGen | Business Growth Partner – Strategy, Marketing & Technology",
  description:
    "SM NextGen is your complete business growth partner, connecting business strategy, marketing, branding, technology, AI and automation to help businesses grow.",
  metadataBase: new URL("https://www.smnextgen.com"),
  openGraph: {
    title: "SM NextGen — Your Complete Business Growth Partner",
    description:
      "Build stronger brands. Create smarter systems. Grow better businesses.",
    url: "https://www.smnextgen.com",
    siteName: "SM NextGen",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Sync initial theme cleanly before hydration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("smn-theme")||localStorage.getItem("theme");if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);if(t==="dark")document.documentElement.classList.add("dark");else document.documentElement.classList.remove("dark");}catch(e){}})();`,
          }}
        />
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
        {/* Structured Data: Organization & LocalBusiness */}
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
                  "@type": "LocalBusiness",
                  "@id": "https://www.smnextgen.com/#localbusiness",
                  name: "SM NextGen",
                  image: "https://www.smnextgen.com/images/logo.png",
                  telephone: "+91 70735 38077",
                  email: "info@smnextgen.com",
                  url: "https://www.smnextgen.com",
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Udaipur",
                    addressRegion: "Rajasthan",
                    addressCountry: "IN",
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className="smn-site antialiased overflow-x-clip">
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
