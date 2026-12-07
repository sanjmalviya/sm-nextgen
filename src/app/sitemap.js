import { CAPABILITY_PILLARS } from "./lib/smnData";

export default function sitemap() {
  const baseUrl = "https://www.smnextgen.com";

  const staticRoutes = [
    "",
    "/capabilities",
    "/how-we-grow",
    "/how-we-grow/process",
    "/how-we-grow/growth-diagnostic",
    "/how-we-grow/engagements",
    "/industries",
    "/our-work",
    "/company/about",
    "/company/team",
    "/company/philosophy",
    "/growth-os",
    "/insights",
    "/tools",
    "/contact",
    "/services",
    "/how-we-work",
    "/about",
    "/case-studies",
    "/blogs",
    "/privacy-policy",
    "/terms-and-conditions",
    "/cookie-policy",
    "/refund-policy",
    "/data-deletion",
  ];

  const capabilityRoutes = CAPABILITY_PILLARS.map((c) => `/capabilities/${c.slug}`);

  return [...staticRoutes, ...capabilityRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/growth-os" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/capabilities") ? 0.9 : 0.8,
  }));
}
