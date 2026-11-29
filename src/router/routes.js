/**
 * Route table for the classic site.
 *
 * Hand-rolled on purpose: the prerender spike proved the routing model without
 * adding a dependency. This module is the single source of truth for paths,
 * page kinds, and document metadata.
 */

import { findProject, profileData } from "../data/portfolioData.js";

export const SITE_NAME = profileData.name;
export const POSITIONING = "Software Engineer — Java & AI Systems";

export const routes = [
  {
    path: "/",
    kind: "home",
    layout: "root",
    title: `${SITE_NAME} · ${POSITIONING}`,
    description:
      "Software engineer working on Java services, backend systems, and applied AI: retrieval pipelines, LLM orchestration, and evaluated RAG systems.",
  },
  {
    path: "/work",
    kind: "work",
    layout: "root",
    title: `Work · ${SITE_NAME}`,
    description:
      "Selected software and AI work: retrieval pipelines, graph-based fraud detection, and backend services.",
  },
  {
    path: "/contact",
    kind: "contact",
    layout: "root",
    title: `Contact · ${SITE_NAME}`,
    description: "Email, LinkedIn, and GitHub. No form, no tracking.",
  },
  {
    path: "/explore",
    kind: "explore",
    layout: "bare",
    title: `The Workspace · ${SITE_NAME}`,
    description:
      "An interactive 3D workspace. Lazy-loaded, desktop and mobile, reduced-motion safe.",
  },
];

export const notFoundRoute = {
  path: null,
  kind: "not-found",
  layout: "root",
  title: `Not found · ${SITE_NAME}`,
  description: "This page does not exist.",
};

export function projectPath(project) {
  return `/projects/${project.id}`;
}

function projectMeta(project) {
  return {
    path: projectPath(project),
    kind: "project",
    layout: "root",
    slug: project.id,
    title: `${project.title} · ${SITE_NAME}`,
    description: project.description,
  };
}

/**
 * Resolves a pathname to a route, its params, and its metadata.
 * Unknown paths return the not-found route with status 404.
 */
export function matchRoute(pathname) {
  const clean =
    pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

  const direct = routes.find((route) => route.path === clean);
  if (direct) {
    return { route: direct, params: {}, status: 200 };
  }

  const projectMatch = clean.match(/^\/projects\/([^/]+)$/);
  if (projectMatch) {
    const project = findProject(projectMatch[1]);
    if (project) {
      return { route: projectMeta(project), params: { slug: project.id }, status: 200 };
    }
  }

  return { route: notFoundRoute, params: {}, status: 404 };
}

export const navItems = [
  { label: "Work", to: "/#work" },
  { label: "About", to: "/#about" },
  { label: "Services", to: "/#services" },
  { label: "Contact", to: "/#contact" },
];
