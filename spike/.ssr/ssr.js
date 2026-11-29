import { jsx, jsxs } from "react/jsx-runtime";
import { renderToString } from "react-dom/server";
import { useEffect, useState } from "react";
const profileData = {
  name: "Syed Saifuddin",
  email: "ssaifssyed17@gmail.com",
  github: "https://github.com/coder6919",
  linkedin: "https://www.linkedin.com/in/syed-saifuddin-a56564217"
};
const projectsData = [
  {
    id: "rag-support-agent",
    title: "RAG-Based Knowledge & Support Agent",
    category: "AI / RAG Agent",
    description: "Retrieval-Augmented Generation agent that answers questions from a real, messy document set (PDFs, tables, scanned files) with cited sources, addressing how support and knowledge teams waste time searching scattered internal docs.",
    highlights: [
      "Designed a hybrid retrieval pipeline (vector + keyword search) with cross-encoder reranking to improve retrieval precision over naive top-k vector search.",
      "Implemented grounded generation with explicit refusal behavior for out-of-scope questions to reduce hallucination; evaluated with the Ragas framework across a 21-question set — 0.97 faithfulness, 0.90 context precision, 0.95 context recall, and 10/12 passed on adversarial, refusal, and conflicting-source checks — versus a naive top-k-only baseline that scored 0% on context precision and recall."
    ],
    stack: ["Python", "LangChain", "Claude API", "Qdrant", "Hybrid Search"],
    live: "https://ground-work-ashen.vercel.app/",
    github: "https://github.com/coder6919/GroundWork"
  },
  {
    id: "fraud-ring-detection",
    title: "Graph-Based Fraud Ring Detection",
    category: "Graph ML / Full Stack",
    description: "Full-stack fraud ring detection system modeling 590K+ transactions as a 43K-node shared-identifier graph, using Louvain community detection (modularity ~0.50) to surface 86 candidate fraud rings — a network-structure signal a per-transaction classifier can't see by design.",
    highlights: [
      "Diagnosed a scoring-weight miscalibration and rebalanced the ring-scoring formula, raising top-ring precision from ~6% to 100% at the strictest threshold (50% at a broader tier); engineered noise-resistant graph construction (inverse-frequency edge dampening, hard exclusion cap) to stop generic shared identifiers from collapsing the graph into false connections.",
      "Ran a matched-alert-volume comparison (76 alerts) against a held-out Random Forest baseline — 63% vs. 50% precision, 0.93% vs. 0.16% recall — and documented why recall is structurally capped for isolated, non-ring fraud rather than overstating results.",
      "Shipped a live transaction-scoring feature: serialized the trained model behind a POST /score endpoint with an 8-field simplified input (feature-importance ranked), tying predictions back to the graph to flag known ring membership in real time; built a from-scratch force-directed graph visualization in React/SVG for interactive ring and account exploration."
    ],
    stack: ["Python", "NetworkX", "FastAPI", "React", "D3", "Scikit-learn"],
    live: "https://fraud-detection-ten-beryl.vercel.app/",
    github: "https://github.com/coder6919/fraud-detection"
  },
  {
    id: "video-streaming",
    title: "Video Streaming Platform",
    category: "Full Stack / Cloud",
    date: "Jan 2026",
    description: "Scalable MERN video streaming backend hosted on AWS Lambda. Engineered custom video pipeline with sub-200ms latency and 92 Lighthouse performance score.",
    stack: ["React", "Node.js", "AWS Lambda", "MongoDB", "Redux"],
    thumbnail: "/yt1.webp",
    screenshots: ["/yt2.webp", "/yt3.webp"],
    github: "https://github.com/coder6919"
  },
  {
    id: "patient-mgmt",
    title: "Patient Management System",
    category: "Microservices / Java",
    date: "Jan 2026",
    description: "Microservices architecture utilizing Spring Boot and Docker. Integrated gRPC for high-throughput, low-latency inter-service communication with PostgreSQL persistence.",
    stack: ["Java", "Spring Boot", "Docker", "PostgreSQL", "gRPC"],
    thumbnail: "/ptm1.webp",
    screenshots: ["/ptm1.webp", "/ptm2.webp"],
    github: "https://github.com/coder6919"
  },
  {
    id: "ai-lifesaver",
    title: "AI LifeSaver",
    category: "Real-time AI / Viz",
    date: "May 2025",
    description: "Real-time data visualization engine processing streaming inputs with sub-100ms update frequency over WebSockets and Apache Kafka pipelines.",
    stack: ["Next.js", "Kafka", "Python", "WebSockets"],
    thumbnail: "/ailivesaverhome.webp",
    screenshots: ["/lifesaverusage1.webp", "/lifesaverusage2.webp"],
    github: "https://github.com/coder6919"
  },
  {
    id: "movieflix",
    title: "MovieFlix SPA",
    category: "Frontend Architecture",
    date: "Nov 2025",
    description: "Engineered a multi-page Single Page Application using React Router v6, dynamic nested routing, and Appwrite Cloud Database for media indexing and search.",
    stack: ["React", "Tailwind CSS", "Appwrite", "React Router"],
    thumbnail: "/movieflx1.webp",
    screenshots: ["/movieflx2.webp", "/movieflx3.webp"],
    github: "https://github.com/coder6919"
  }
];
const SITE = process.env.SITE_URL || "https://portfolio.example";
const NAME = profileData.name;
const POSITIONING = "Software Engineer — Java & AI Systems";
const projectRoutes = projectsData.map((project) => ({
  path: `/projects/${project.id}`,
  entry: "classic",
  kind: "project",
  slug: project.id,
  title: `${project.title} — ${NAME}`,
  description: project.description
}));
const routes = [
  {
    path: "/",
    entry: "classic",
    kind: "home",
    title: `${NAME} · ${POSITIONING}`,
    description: "Software engineer working on Java services, backend systems, and applied AI: retrieval pipelines, LLM orchestration, and evaluated RAG systems."
  },
  {
    path: "/work",
    entry: "classic",
    kind: "work",
    title: `Work — ${NAME}`,
    description: "Selected software and AI work: retrieval pipelines, graph-based fraud detection, and backend services."
  },
  {
    path: "/contact",
    entry: "classic",
    kind: "contact",
    title: `Contact — ${NAME}`,
    description: "Email, LinkedIn, and GitHub. No form, no tracking."
  },
  {
    path: "/explore",
    entry: "explore",
    kind: "explore",
    title: `The Workspace — ${NAME}`,
    description: "An interactive 3D workspace. Lazy-loaded, desktop and mobile, reduced-motion safe."
  },
  ...projectRoutes
];
const notFoundRoute = {
  path: null,
  entry: "classic",
  kind: "not-found",
  status: 404,
  title: `Not found — ${NAME}`,
  description: "This page does not exist."
};
function matchRoute(pathname) {
  const clean = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
  const direct = routes.find((r) => r.path === clean);
  if (direct) {
    return { route: direct, params: direct.slug ? { slug: direct.slug } : {} };
  }
  const project = clean.match(/^\/projects\/([^/]+)$/);
  if (project) {
    const route = routes.find(
      (r) => r.kind === "project" && r.slug === project[1]
    );
    if (route) return { route, params: { slug: project[1] } };
  }
  return { route: notFoundRoute, params: {} };
}
routes.map((r) => r.path);
const NAV = [
  ["Work", "/work"],
  ["Contact", "/contact"],
  ["The room", "/explore"]
];
function usePath(initialPath) {
  const [path, setPath] = useState(initialPath);
  useEffect(() => {
    const sync = () => setPath(window.location.pathname);
    window.addEventListener("popstate", sync);
    window.addEventListener("spike:navigate", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("spike:navigate", sync);
    };
  }, []);
  return path;
}
function Link({ to, children, ...rest }) {
  return /* @__PURE__ */ jsx(
    "a",
    {
      href: to,
      onClick: (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
          return;
        }
        event.preventDefault();
        window.history.pushState({}, "", to);
        window.dispatchEvent(new Event("spike:navigate"));
        window.scrollTo(0, 0);
      },
      ...rest,
      children
    }
  );
}
function Masthead() {
  return /* @__PURE__ */ jsxs("header", { className: "masthead", children: [
    /* @__PURE__ */ jsxs(Link, { to: "/", className: "brand", children: [
      /* @__PURE__ */ jsx("span", { className: "brand-name", children: NAME }),
      /* @__PURE__ */ jsx("span", { className: "brand-role", children: POSITIONING })
    ] }),
    /* @__PURE__ */ jsx("nav", { "aria-label": "Primary", children: /* @__PURE__ */ jsx("ul", { className: "nav", children: NAV.map(([label, href]) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: href, children: label }) }, href)) }) })
  ] });
}
function Page({ children }) {
  return /* @__PURE__ */ jsxs("div", { className: "shell", children: [
    /* @__PURE__ */ jsx("p", { className: "spike-note", children: "Phase 2 spike · prerendered HTML · not the final design" }),
    /* @__PURE__ */ jsx(Masthead, {}),
    /* @__PURE__ */ jsx("main", { id: "main", children }),
    /* @__PURE__ */ jsxs("footer", { className: "foot", children: [
      /* @__PURE__ */ jsxs("span", { children: [
        NAME,
        " — ",
        POSITIONING
      ] }),
      /* @__PURE__ */ jsx("span", { className: "mono", children: /* @__PURE__ */ jsx("a", { href: `mailto:${profileData.email}`, children: profileData.email }) })
    ] })
  ] });
}
function Home() {
  const featured = projectsData.slice(0, 3);
  return /* @__PURE__ */ jsxs(Page, { children: [
    /* @__PURE__ */ jsxs("section", { className: "hero", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "01 — Index" }),
      /* @__PURE__ */ jsxs("h1", { children: [
        NAME,
        /* @__PURE__ */ jsx("br", {}),
        /* @__PURE__ */ jsx("span", { className: "hero-sub", children: "Java services, backend systems, applied AI." })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "lede", children: "I build systems that have to hold up outside a notebook: services with clear boundaries, retrieval pipelines that cite their sources, and evaluations that say what the system actually does." }),
      /* @__PURE__ */ jsxs("div", { className: "cta-row", children: [
        /* @__PURE__ */ jsxs(Link, { to: "/work", className: "cta", children: [
          "Selected work ",
          /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "→" })
        ] }),
        /* @__PURE__ */ jsx(Link, { to: "/contact", className: "cta cta--quiet", children: "Contact" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "section", "aria-labelledby": "featured", children: [
      /* @__PURE__ */ jsxs("div", { className: "section-head", children: [
        /* @__PURE__ */ jsx("h2", { id: "featured", children: "Selected work" }),
        /* @__PURE__ */ jsxs("span", { className: "mono", children: [
          "03 of ",
          projectsData.length
        ] })
      ] }),
      /* @__PURE__ */ jsx("ul", { className: "project-list", children: featured.map((project, i) => /* @__PURE__ */ jsx("li", { className: "project-row", children: /* @__PURE__ */ jsxs(Link, { to: `/projects/${project.id}`, className: "project-link", children: [
        /* @__PURE__ */ jsx("span", { className: "mono project-num", children: String(i + 1).padStart(2, "0") }),
        /* @__PURE__ */ jsxs("span", { className: "project-main", children: [
          /* @__PURE__ */ jsx("span", { className: "project-title", children: project.title }),
          /* @__PURE__ */ jsx("span", { className: "project-cat", children: project.category })
        ] }),
        /* @__PURE__ */ jsx("span", { className: "project-stack mono", children: project.stack.slice(0, 3).join(" · ") }),
        /* @__PURE__ */ jsx("span", { className: "project-arrow", "aria-hidden": "true", children: "→" })
      ] }) }, project.id)) })
    ] })
  ] });
}
function Work() {
  return /* @__PURE__ */ jsxs(Page, { children: [
    /* @__PURE__ */ jsxs("section", { className: "hero hero--short", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "02 — Work" }),
      /* @__PURE__ */ jsx("h1", { children: "Complete index" }),
      /* @__PURE__ */ jsx("p", { className: "lede", children: "Everything I can show publicly. Each entry links to a page with the problem, the decisions, and what I would do differently." })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "section", children: /* @__PURE__ */ jsx("ul", { className: "project-list", children: projectsData.map((project, i) => /* @__PURE__ */ jsx("li", { className: "project-row", children: /* @__PURE__ */ jsxs(Link, { to: `/projects/${project.id}`, className: "project-link", children: [
      /* @__PURE__ */ jsx("span", { className: "mono project-num", children: String(i + 1).padStart(2, "0") }),
      /* @__PURE__ */ jsxs("span", { className: "project-main", children: [
        /* @__PURE__ */ jsx("span", { className: "project-title", children: project.title }),
        /* @__PURE__ */ jsx("span", { className: "project-cat", children: project.category })
      ] }),
      /* @__PURE__ */ jsx("span", { className: "project-stack mono", children: project.stack.slice(0, 3).join(" · ") }),
      /* @__PURE__ */ jsx("span", { className: "project-arrow", "aria-hidden": "true", children: "→" })
    ] }) }, project.id)) }) })
  ] });
}
function ProjectPage({ slug }) {
  const project = projectsData.find((p) => p.id === slug);
  if (!project) return /* @__PURE__ */ jsx(NotFound, {});
  return /* @__PURE__ */ jsx(Page, { children: /* @__PURE__ */ jsxs("article", { className: "case", children: [
    /* @__PURE__ */ jsxs("p", { className: "eyebrow", children: [
      project.category,
      " · ",
      project.id
    ] }),
    /* @__PURE__ */ jsx("h1", { className: "case-title", children: project.title }),
    /* @__PURE__ */ jsx("p", { className: "lede", children: project.description }),
    /* @__PURE__ */ jsxs("dl", { className: "spec", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("dt", { children: "Stack" }),
        /* @__PURE__ */ jsx("dd", { children: project.stack.join(", ") })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("dt", { children: "Links" }),
        /* @__PURE__ */ jsxs("dd", { children: [
          project.live ? /* @__PURE__ */ jsx("a", { href: project.live, rel: "noreferrer noopener", target: "_blank", children: "Live" }) : null,
          project.live && project.github ? " · " : null,
          project.github ? /* @__PURE__ */ jsx("a", { href: project.github, rel: "noreferrer noopener", target: "_blank", children: "Repository" }) : null
        ] })
      ] })
    ] }),
    Array.isArray(project.highlights) && project.highlights.length ? /* @__PURE__ */ jsxs("section", { className: "section", "aria-labelledby": "notes", children: [
      /* @__PURE__ */ jsx("h2", { id: "notes", children: "Notes" }),
      /* @__PURE__ */ jsx("ul", { className: "notes", children: project.highlights.map((line) => /* @__PURE__ */ jsx("li", { children: line }, line)) })
    ] }) : null,
    /* @__PURE__ */ jsx("p", { className: "back", children: /* @__PURE__ */ jsx(Link, { to: "/work", children: "← All work" }) })
  ] }) });
}
function Contact() {
  return /* @__PURE__ */ jsx(Page, { children: /* @__PURE__ */ jsxs("section", { className: "hero hero--short", children: [
    /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "03 — Contact" }),
    /* @__PURE__ */ jsx("h1", { children: "Have a system to build?" }),
    /* @__PURE__ */ jsx("p", { className: "lede", children: "Email is the reliable channel. I read everything and reply to work that is a fit." }),
    /* @__PURE__ */ jsxs("ul", { className: "contact-list", children: [
      /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: `mailto:${profileData.email}`, children: profileData.email }) }),
      /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: profileData.linkedin, target: "_blank", rel: "noreferrer noopener", children: "LinkedIn" }) }),
      /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: profileData.github, target: "_blank", rel: "noreferrer noopener", children: "GitHub" }) })
    ] })
  ] }) });
}
function NotFound() {
  return /* @__PURE__ */ jsx(Page, { children: /* @__PURE__ */ jsxs("section", { className: "hero hero--short", children: [
    /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "404" }),
    /* @__PURE__ */ jsx("h1", { children: "This page does not exist." }),
    /* @__PURE__ */ jsx("p", { className: "lede", children: "The link may be old, or the project may have moved." }),
    /* @__PURE__ */ jsx("p", { className: "back", children: /* @__PURE__ */ jsx(Link, { to: "/", children: "← Back to the index" }) })
  ] }) });
}
function ExploreShell() {
  return /* @__PURE__ */ jsxs("div", { className: "explore-shell", children: [
    /* @__PURE__ */ jsx("div", { className: "explore-stage", id: "workspace-root", children: /* @__PURE__ */ jsxs("div", { className: "explore-skeleton", children: [
      /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "06 — The workspace" }),
      /* @__PURE__ */ jsx("h1", { children: "The portfolio is also a room." }),
      /* @__PURE__ */ jsx("p", { className: "lede", id: "boot-status", children: "Loading the 3D workspace. If WebGL is unavailable, the classic index has everything." })
    ] }) }),
    /* @__PURE__ */ jsx(Link, { to: "/", className: "explore-back", children: "← Index" })
  ] });
}
function App({ initialPath }) {
  const path = usePath(initialPath);
  const { route, params } = matchRoute(path);
  useEffect(() => {
    document.documentElement.dataset.hydrated = "true";
  }, []);
  useEffect(() => {
    document.title = route.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", route.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", route.title);
    const ogDescription = document.querySelector(
      'meta[property="og:description"]'
    );
    if (ogDescription) {
      ogDescription.setAttribute("content", route.description);
    }
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && route.path) {
      canonical.setAttribute("href", `${SITE}${route.path}`);
    }
  }, [route]);
  switch (route.kind) {
    case "home":
      return /* @__PURE__ */ jsx(Home, {});
    case "work":
      return /* @__PURE__ */ jsx(Work, {});
    case "project":
      return /* @__PURE__ */ jsx(ProjectPage, { slug: params.slug });
    case "contact":
      return /* @__PURE__ */ jsx(Contact, {});
    case "explore":
      return /* @__PURE__ */ jsx(ExploreShell, {});
    default:
      return /* @__PURE__ */ jsx(NotFound, {});
  }
}
function render(pathname) {
  return renderToString(/* @__PURE__ */ jsx(App, { initialPath: pathname }));
}
export {
  render as default,
  render
};
