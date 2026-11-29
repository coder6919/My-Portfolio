import { StrictMode, useEffect } from "react";
import { hydrateRoot } from "react-dom/client";
import App from "./classic/App.jsx";
import "./classic/classic.css";

const root = document.getElementById("root");
const path = window.__ROUTE__ || "/";

if (path === "/explore") {
  // The 3D workspace is its own root. Never hydrate it: replace the
  // prerendered skeleton with the lazy-loaded app, leaving the shell intact.
  const stage = document.getElementById("workspace-root");
  stage.replaceChildren();
  const status = document.getElementById("boot-status");
  if (status) status.textContent = "Loading the 3D workspace…";

  import("./explore/mount.jsx")
    .then((mod) => mod.default(stage))
    .catch((error) => {
      console.error("Workspace failed to load", error);
      const stageFallback = document.getElementById("workspace-root");
      if (stageFallback) {
        stageFallback.innerHTML =
          '<p class="explore-fallback">The 3D workspace could not load. The classic index has everything.</p>';
      }
    });
} else {
  hydrateRoot(
    root,
    <StrictMode>
      <App initialPath={path} />
    </StrictMode>,
  );
}
