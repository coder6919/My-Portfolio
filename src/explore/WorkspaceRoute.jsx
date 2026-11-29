import { useEffect } from "react";
import "../index.css";
import App from "../App.jsx";

/**
 * Loaded only on /explore. Keeps Tailwind, the viewport lock, and Three.js out
 * of the classic entry.
 */
export default function WorkspaceRoute() {
  useEffect(() => {
    document.body.classList.add("explore-mode");
    return () => document.body.classList.remove("explore-mode");
  }, []);

  return <App />;
}
