import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

const RouterContext = createContext(null);

function readLocation() {
  return {
    pathname: window.location.pathname,
    search: window.location.search,
    hash: window.location.hash,
  };
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function focusMain() {
  const main = document.getElementById("main");
  if (main) main.focus({ preventScroll: true });
}

function createEntryKey() {
  return `nav-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Hand-rolled history router.
 *
 * Responsibilities: current location, push/replace navigation, scroll
 * restoration on back/forward, scroll-to-top on push, hash scrolling, and focus
 * reset to the main landmark after a route change.
 */
export function RouterProvider({ children }) {
  const [location, setLocation] = useState(readLocation);
  const scrollPositions = useRef(new Map());
  const entryKey = useRef(null);
  const pendingScroll = useRef(0);
  const navigationType = useRef("initial");
  const previousPath = useRef(location.pathname);

  // Scroll positions are keyed by history entry, not pathname, so Back and
  // Forward both restore correctly. The browser's own restoration is disabled
  // to avoid it fighting ours.
  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    if (!window.history.state?.key) {
      const key = createEntryKey();
      window.history.replaceState({ ...window.history.state, key }, "");
      entryKey.current = key;
    } else {
      entryKey.current = window.history.state.key;
    }
  }, []);

  useEffect(() => {
    const onPopState = (event) => {
      scrollPositions.current.set(entryKey.current, window.scrollY);

      const key = event.state?.key ?? createEntryKey();
      if (!event.state?.key) {
        window.history.replaceState({ ...event.state, key }, "");
      }

      entryKey.current = key;
      pendingScroll.current = scrollPositions.current.get(key);
      navigationType.current = "pop";
      setLocation(readLocation());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((to, options = {}) => {
    const url = new URL(to, window.location.origin);

    if (url.origin !== window.location.origin) {
      window.location.assign(url.href);
      return;
    }

    scrollPositions.current.set(entryKey.current, window.scrollY);

    if (options.replace) {
      window.history.replaceState(
        { ...window.history.state, key: entryKey.current },
        "",
        url.href,
      );
    } else {
      const key = createEntryKey();
      entryKey.current = key;
      window.history.pushState({ key }, "", url.href);
    }

    navigationType.current = "push";
    setLocation({
      pathname: url.pathname,
      search: url.search,
      hash: url.hash,
    });
  }, []);

  useLayoutEffect(() => {
    if (navigationType.current === "initial") {
      // Deep links such as /work#notes land before React renders the target,
      // so the browser cannot scroll to it on its own.
      if (location.hash) {
        const id = location.hash.slice(1);
        requestAnimationFrame(() => {
          document
            .getElementById(id)
            ?.scrollIntoView({ behavior: "auto", block: "start" });
        });
      }
      return;
    }

    const { pathname, hash } = location;
    const pathChanged = previousPath.current !== pathname;
    previousPath.current = pathname;

    if (navigationType.current === "pop") {
      const saved = pendingScroll.current;
      const anchor = hash ? document.getElementById(hash.slice(1)) : null;
      if (saved === undefined && anchor) {
        anchor.scrollIntoView({ behavior: "auto", block: "start" });
        if (pathChanged) focusMain();
        return;
      }

      const top = saved ?? 0;
      window.scrollTo(0, top);

      // The document may still be settling (fonts, images). Re-apply once.
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo(0, Math.min(top, Math.max(0, max)));
      });

      if (pathChanged) focusMain();
      return;
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.focus({ preventScroll: true });
        target.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
          block: "start",
        });
        return;
      }
    }

    window.scrollTo(0, 0);
    if (pathChanged) focusMain();
  }, [location]);

  return (
    <RouterContext.Provider value={{ location, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const value = useContext(RouterContext);
  if (!value) throw new Error("useRouter must be used inside RouterProvider");
  return value;
}

export function useLocation() {
  return useRouter().location;
}

export function Link({ to, replace = false, onClick, children, ...rest }) {
  const { navigate } = useRouter();

  return (
    <a
      href={to}
      onClick={(event) => {
        onClick?.(event);

        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }

        if (rest.target && rest.target !== "_self") return;
        if (rest.download) return;

        const url = new URL(to, window.location.origin);
        if (url.origin !== window.location.origin) return;

        event.preventDefault();
        navigate(to, { replace });
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
