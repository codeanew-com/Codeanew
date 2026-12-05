import axios from "axios";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { serviceDetails } from "../src/constants/serviceDetails.js";
import { company } from "../src/constants/company.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DIRECTUS_URL = process.env.VITE_DIRECTUS_URL
  || "http://localhost:8055";
const SITE_URL = "https://codeanew.com";
const OUTPUT = path.resolve(__dirname, "../public/sitemap.xml");
const LLMS_OUTPUT = path.resolve(__dirname, "../public/llms.txt");

const today = new Date().toISOString().split("T")[0];

const staticPages = [
  {
    url: "/",
    lastmod: today,
    changefreq: "weekly",
    priority: "1.0",
    comment: "Home — highest priority",
  },
  {
    url: "/services",
    lastmod: today,
    changefreq: "monthly",
    priority: "0.9",
    comment: "Services — high value conversion page",
  },
  {
    url: "/blog",
    lastmod: today,
    changefreq: "daily",
    priority: "0.9",
    comment: "Blog listing — updates as posts are added",
  },
  {
    url: "/contact-us",
    lastmod: today,
    changefreq: "monthly",
    priority: "0.8",
    comment: "Contact — high conversion, stable content",
  },
  {
    url: "/our-work",
    lastmod: today,
    changefreq: "weekly",
    priority: "0.8",
    comment: "Our Work listing — updates as projects are added",
  },
  {
    url: "/about",
    lastmod: today,
    changefreq: "monthly",
    priority: "0.7",
    comment: "About — team changes occasionally",
  },
  {
    url: "/our-process",
    lastmod: today,
    changefreq: "yearly",
    priority: "0.5",
    comment: "Our Process — stable, rarely changes",
  },
  {
    url: "/privacy",
    lastmod: today,
    changefreq: "yearly",
    priority: "0.2",
    comment: "Privacy — changes only when policy updates",
  },
];

// One page per service — content lives in src/constants/serviceDetails.js
const servicePages = serviceDetails.map((s) => ({
  url: `/services/${s.slug}`,
  lastmod: today,
  changefreq: "monthly",
  priority: "0.8",
  comment: `Service: ${s.title}`,
}));

const formatUrl = ({ url, lastmod, changefreq, priority, comment }) => `
  <!-- ${comment} -->
  <url>
    <loc>${SITE_URL}${url}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;

// Keeps each llms.txt line on one line and trims long text
const oneLine = (text = "", max = 200) => {
  const clean = String(text).replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trim()}…` : clean;
};

const buildLlmsTxt = ({ blogs, projects }) => {
  const link = (title, url, desc) =>
    `- [${oneLine(title, 120)}](${SITE_URL}${url})${desc ? `: ${oneLine(desc)}` : ""}`;

  return `# codeanew

> codeanew (Codeanew Technologies) is a software development company based in Dubai, UAE. We build custom web applications, mobile apps, e-commerce stores, CRM/ERP systems, cloud infrastructure and AI automation for businesses in the UAE and beyond.

- Location: Dubai, UAE
- Email: ${company.email}
- Phone: ${company.phone}
- Website: ${SITE_URL}

## Company

${link("Home", "/", "Overview of codeanew and what we offer")}
${link("About", "/about", "Who we are and how we work")}
${link("Our Process", "/our-process", "How we deliver projects, from discovery to launch and support")}
${link("Services", "/services", "All services, grouped into Digital Transformation, Custom Software Development, and Cloud & Infrastructure")}
${link("Contact", "/contact-us", "Request a free consultation or project quote")}

## Services

${serviceDetails.map((s) => link(s.title, `/services/${s.slug}`, s.seoDescription)).join("\n")}

## Our Work

${projects.map((p) => link(p.title || p.slug, `/our-work/${p.slug}`, p.short)).join("\n") || "- No published projects yet"}

## Blog

${blogs.map((b) => link(b.title || b.slug, `/blog/${b.slug}`, b.excerpt)).join("\n") || "- No published posts yet"}

## Optional

${link("Privacy Policy", "/privacy")}
${link("Sitemap", "/sitemap.xml")}
`;
};

const generate = async () => {
  console.log("\n🗺  Generating sitemap...\n");

  try {
    console.log("  Fetching blog posts...");
    const blogRes = await axios.get(`${DIRECTUS_URL}/items/blog_posts`, {
      params: {
        filter: { status: { _eq: "published" } },
        fields: ["slug", "title", "excerpt", "date_updated", "date_created"],
        sort: ["-date_created"],
      },
    });
    const blogs = blogRes.data.data || [];
    console.log(`  ✓ Found ${blogs.length} blog posts`);

    console.log("  Fetching projects...");
    const projectRes = await axios.get(`${DIRECTUS_URL}/items/projects`, {
      params: {
        filter: { status: { _eq: "published" } },
        fields: ["slug", "title", "short", "date_created"],
        sort: ["-date_created"],
      },
    });
    const projects = projectRes.data.data || [];
    console.log(`  ✓ Found ${projects.length} projects`);

    const staticUrls = [...staticPages, ...servicePages].map(formatUrl);

    const blogUrls = blogs.map((post) => `
  <!-- Blog: ${post.slug} -->
  <url>
    <loc>${SITE_URL}/blog/${post.slug}</loc>
    <lastmod>${
      new Date(post.date_updated || post.date_created || Date.now())
        .toISOString()
        .split("T")[0]
    }</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`);

    const projectUrls = projects.map((project) => `
  <!-- Project: ${project.slug} -->
  <url>
    <loc>${SITE_URL}/our-work/${project.slug}</loc>
    <lastmod>${
      new Date(project.date_created || Date.now())
        .toISOString()
        .split("T")[0]
    }</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.6</priority>
  </url>`);

    const totalUrls = staticUrls.length + blogUrls.length + projectUrls.length;

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!--
  sitemap.xml — codeanew
  Generated: ${new Date().toUTCString()}
  Total URLs: ${totalUrls}

  DO NOT edit manually — regenerate using:
  npm run sitemap
-->
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="
    http://www.sitemaps.org/schemas/sitemap/0.9
    http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">

  <!-- ═══════════════════════════════════ -->
  <!-- STATIC PAGES                        -->
  <!-- ═══════════════════════════════════ -->
  ${staticUrls.join("")}

  <!-- ═══════════════════════════════════ -->
  <!-- BLOG POSTS (${blogs.length})                     -->
  <!-- ═══════════════════════════════════ -->
  ${blogUrls.join("")}

  <!-- ═══════════════════════════════════ -->
  <!-- PROJECTS (${projects.length})                    -->
  <!-- ═══════════════════════════════════ -->
  ${projectUrls.join("")}

</urlset>`;

    fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
    fs.writeFileSync(OUTPUT, xml, "utf-8");

    // ── llms.txt — a plain-text summary of the site for AI tools ──
    fs.writeFileSync(LLMS_OUTPUT, buildLlmsTxt({ blogs, projects }), "utf-8");
    console.log(`  ✓ llms.txt saved to ${LLMS_OUTPUT}`);

    console.log(`\n✅ Sitemap generated successfully`);
    console.log(`   Total URLs : ${totalUrls}`);
    console.log(`   Static     : ${staticUrls.length}`);
    console.log(`   Blog posts : ${blogUrls.length}`);
    console.log(`   Projects   : ${projectUrls.length}`);
    console.log(`   Saved to   : ${OUTPUT}\n`);
  } catch (err) {
    console.error("\n❌ Sitemap generation failed:", err.message);
    process.exit(1);
  }
};

generate();
