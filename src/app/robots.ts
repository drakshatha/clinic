import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // AI search citability crawlers — explicitly allowed
      { userAgent: "OAI-SearchBot",    allow: "/" },  // ChatGPT Search citations
      { userAgent: "Claude-SearchBot", allow: "/" },  // Claude AI Search citations
      { userAgent: "PerplexityBot",    allow: "/" },  // Perplexity citations
      // Training-only crawlers — blocked (no search citability benefit)
      { userAgent: "GPTBot",           disallow: "/" },
      { userAgent: "ClaudeBot",        disallow: "/" },
      { userAgent: "Google-Extended",  disallow: "/" },
      { userAgent: "Bytespider",       disallow: "/" },
      { userAgent: "CCBot",            disallow: "/" },
      // All other crawlers (Googlebot, Bingbot, etc.)
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/admin", "/patient/", "/patient", "/edit/", "/edit", "/api/", "/api"],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
