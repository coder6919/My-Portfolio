/**
 * Route table for the prerender spike.
 *
 * This is the single source of truth for: which URLs exist, which bundle
 * entry owns them, and what metadata each URL ships in its static HTML.
 * The prerender script and the client router both import this module.
 */

import { profileData, projectsData } from "../src/data/portfolioData.js";

// Placeholder origin. Real origin is injected at build time via SITE_URL.
export const SITE = process.env.SITE_URL || "https://portfolio.example";

export const NAME = profileData.name;
export const POSITIONING = "Software Engineer — Java & AI Systems";

/** Project slugs that get a prerendered detail page. */
const projectRoutes = projectsData.map((project) => ({
  path: `/projects/${project.id}`,
  entry: "classic",
  kind: "project",
  slug: project.id,
  title: `${project.title} — ${NAME}`,
  description: project.description,
}));

export const routes = [
  {
    path: "/",
    entry: "classic",
    kind: "home",
    title: `${NAME} · ${POSITIONING}`,
    description:
      "Software engineer working on Java services, backend systems, and applied AI: retrieval pipelines, LLM orchestration, and evaluated RAG systems.",
  },
  {
    path: "/work",
    entry: "classic",
    kind: "work",
    title: `Work — ${NAME}`,
    description:
      "Selected software and AI work: retrieval pipelines, graph-based fraud detection, and backend services.",
  },
  {
    path: "/contact",
    entry: "classic",
    kind: "contact",
    title: `Contact — ${NAME}`,
    description: "Email, LinkedIn, and GitHub. No form, no tracking.",
  },
  {
    path: "/explore",
    entry: "explore",
    kind: "explore",
    title: `The Workspace — ${NAME}`,
    description:
      "An interactive 3D workspace. Lazy-loaded, desktop and mobile, reduced-motion safe.",
  },
  ...projectRoutes,
];

export const notFoundRoute = {
  path: null,
  entry: "classic",
  kind: "not-found",
  status: 404,
  title: `Not found — ${NAME}`,
  description: "This page does not exist.",
};

/** Returns { route, params } for a pathname. */
export function matchRoute(pathname) {
  const clean = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
  const direct = routes.find((r) => r.path === clean);
  if (direct) {
    return { route: direct, params: direct.slug ? { slug: direct.slug } : {} };
  }

  const project = clean.match(/^\/projects\/([^/]+)$/);
  if (project) {
    const route = routes.find(
      (r) => r.kind === "project" && r.slug === project[1],
    );
    if (route) return { route, params: { slug: project[1] } };
  }

  return { route: notFoundRoute, params: {} };
}

/** Every path that gets a static HTML file. */
export const prerenderPaths = routes.map((r) => r.path);
