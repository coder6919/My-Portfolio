import { renderToString } from "react-dom/server";
import App from "./classic/App.jsx";

/**
 * Renders one route to a static HTML string.
 * No browser APIs are touched on this path: the classic tree is pure markup,
 * and /explore renders only its skeleton.
 */
export function render(pathname) {
  return renderToString(<App initialPath={pathname} />);
}

export default render;
