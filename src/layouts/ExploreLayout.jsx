import { Suspense, lazy } from "react";

const WorkspaceRoute = lazy(() => import("../explore/WorkspaceRoute.jsx"));

function WorkspaceFallback() {
  return (
    <div className="explore-fallback">
      <p className="mono">06 — The workspace</p>
      <h1>The portfolio is also a room.</h1>
      <p>
        Loading the 3D workspace. If WebGL is unavailable, the classic index has
        everything.
      </p>
    </div>
  );
}

/**
 * The 3D experience owns the viewport. No classic header, footer, or scroll.
 */
export default function ExploreLayout() {
  return (
    <div className="explore-shell">
      <Suspense fallback={<WorkspaceFallback />}>
        <WorkspaceRoute />
      </Suspense>
      <a className="explore-back" href="/">
        ← Index
      </a>
    </div>
  );
}
