import { useEffect, useMemo } from "react";
import { useLocation } from "./router/Router.jsx";
import { matchRoute } from "./router/routes.js";
import RootLayout from "./layouts/RootLayout.jsx";
import ExploreLayout from "./layouts/ExploreLayout.jsx";
import HomePage from "./pages/HomePage.jsx";
import WorkPage from "./pages/WorkPage.jsx";
import ProjectPage from "./pages/ProjectPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

function PageFor({ kind, params }) {
  switch (kind) {
    case "home":
      return <HomePage />;
    case "work":
      return <WorkPage />;
    case "project":
      return <ProjectPage slug={params.slug} />;
    case "contact":
      return <ContactPage />;
    default:
      return <NotFoundPage />;
  }
}

export default function AppRoutes() {
  const { pathname } = useLocation();
  const { route, params } = useMemo(() => matchRoute(pathname), [pathname]);

  useEffect(() => {
    document.title = route.title;

    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", route.description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    if (route.path) {
      canonical.setAttribute(
        "href",
        new URL(route.path, window.location.origin).href,
      );
    } else {
      canonical.removeAttribute("href");
    }
  }, [route]);

  if (route.layout === "bare") {
    return <ExploreLayout />;
  }

  return (
    <RootLayout>
      <PageFor kind={route.kind} params={params} />
    </RootLayout>
  );
}
