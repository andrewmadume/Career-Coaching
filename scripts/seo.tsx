import { readFile, writeFile, mkdir } from "node:fs/promises";
import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "../src/App";
import { titles } from "../src/components";
import { articles } from "../src/data";
import { siteOrigin, siteBase } from "../src/config";
const routes = [
  ...Object.keys(titles),
  ...articles.map((a) => "/resources/" + a.slug),
];
const template = await readFile("dist/index.html", "utf8");
const escape = (s: string) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
for (const route of [...routes, "/404"]) {
  const a = articles.find((a) => route === "/resources/" + a.slug);
  const title =
    (a?.title || titles[route] || "Page Not Found") + " | Career Coaching";
  const description =
    a?.intro ||
    "Explore career guidance, CV writing, interview preparation and professional development. Take a practical next step with Career Coaching.";
  const canonical = siteOrigin + siteBase + (route === "/" ? "/" : route);
  const markup = renderToString(
    React.createElement(
      StaticRouter,
      { basename: siteBase, location: siteBase + route },
      React.createElement(App),
    ),
  );
  const structured = JSON.stringify({
    "@context": "https://schema.org",
    "@type": a ? "Article" : "WebPage",
    name: title,
    description,
    url: canonical,
    ...(a ? { headline: a.title } : {}),
  });
  const head =
    '<link rel="canonical" href="' +
    canonical +
    '"/><meta property="og:title" content="' +
    escape(title) +
    '"/><meta property="og:description" content="' +
    escape(description) +
    '"/><meta property="og:type" content="' +
    (a ? "article" : "website") +
    '"/><meta property="og:url" content="' +
    canonical +
    '"/><meta property="og:image" content="' +
    siteOrigin +
    siteBase +
    '/social-card.svg"/><script type="application/ld+json">' +
    structured +
    "</script>";
  const html = template
    .replace(/<title>.*?<\/title>/, "<title>" + escape(title) + "</title>")
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?\s*>/,
      '<meta name="description" content="' + escape(description) + '"/>',
    )
    .replace("</head>", head + "</head>")
    .replace('<div id="root"></div>', '<div id="root">' + markup + "</div>");
  const trailingMarkup = renderToString(
    React.createElement(
      StaticRouter,
      {
        basename: siteBase,
        location: siteBase + route + (route.endsWith("/") ? "" : "/"),
      },
      React.createElement(App),
    ),
  );
  if (route !== "/404" && trailingMarkup.includes("PAGE NOT FOUND"))
    throw new Error("Trailing-slash route failed: " + route);
  const dir = route === "/" ? "dist" : "dist" + route;
  if (route === "/404") await writeFile("dist/404.html", html);
  else {
    await mkdir(dir, { recursive: true });
    await writeFile(dir + "/index.html", html);
  }
}
await writeFile(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    routes
      .map((r) => "<url><loc>" + siteOrigin + siteBase + r + "</loc></url>")
      .join("") +
    "</urlset>",
);
await writeFile(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " +
    siteOrigin +
    siteBase +
    "/sitemap.xml\n",
);
console.log(
  "Prerendered " + routes.length + " routes, sitemap and 404 fallback.",
);
