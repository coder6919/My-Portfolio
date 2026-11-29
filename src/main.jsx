import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "./router/Router.jsx";
import AppRoutes from "./AppRoutes.jsx";
import "./styles/classic.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider>
      <AppRoutes />
    </RouterProvider>
  </StrictMode>,
);
