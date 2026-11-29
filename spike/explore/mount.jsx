import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../../src/index.css";
import App from "../../src/App.jsx";

/**
 * Mounts the existing 3D workspace into its own root.
 * This module is only reachable through a dynamic import from client.jsx,
 * so Three.js never enters the classic route's static import graph.
 */
export default function mount(element) {
  const root = createRoot(element);
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  return root;
}
