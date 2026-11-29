import { useEffect, useRef } from "react";
import { Link, useLocation } from "../router/Router.jsx";
import { SITE_NAME, POSITIONING, navItems } from "../router/routes.js";
import { profileData } from "../data/portfolioData.js";

function HeaderLinks({ current, hash, onSelect }) {
  return (
    <ul>
      {navItems.map(({ label, to }) => (
        <li key={to}>
          <Link to={to} onClick={onSelect}
            aria-current={current === "/" && to === `/${hash}` ? "location" : undefined}>
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function RootLayout({ children }) {
  const { pathname, hash } = useLocation();
  const menu = useRef(null);
  const current =
    pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 721px)");
    const closeOnDesktop = ({ matches }) => {
      if (matches) menu.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function selectMobileLink(event) {
    if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      menu.current.close();
    }
  }

  return (
    <div className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-head">
        <div className="site-head__inner">
          <Link to="/" className="brand" aria-label={`${SITE_NAME}, home`}>
            <img className="brand__portrait" src="/profile/avatar.webp" width="36" height="36" alt="" />
            <span className="brand__name">{SITE_NAME}</span>
          </Link>

          <nav className="site-nav" aria-label="Primary">
            <HeaderLinks current={current} hash={hash} />
          </nav>

          <Link to="/explore" className="site-room">3D workspace</Link>
          <button type="button" className="site-menu-button"
            aria-haspopup="dialog" aria-controls="site-menu"
            onClick={() => menu.current.showModal()}>
            Menu <span aria-hidden="true">☰</span>
          </button>
        </div>
      </header>

      <dialog className="site-menu" id="site-menu" ref={menu} aria-labelledby="site-menu-title">
        <div className="site-menu__header">
          <span id="site-menu-title">Menu</span>
          <form method="dialog"><button type="submit" autoFocus>Close</button></form>
        </div>
        <nav aria-label="Mobile">
          <HeaderLinks current={current} hash={hash} onSelect={selectMobileLink} />
          <Link to="/explore" onClick={selectMobileLink}>3D workspace</Link>
        </nav>
      </dialog>

      <main id="main" className="site-main" tabIndex={-1}>
        {children}
      </main>

      <footer className="site-foot">
        <div className="site-foot__inner">
          <span>{SITE_NAME} <span className="site-foot__role">· {POSITIONING}</span></span>
          <a href={`mailto:${profileData.email}`}>{profileData.email}</a>
          <span className="site-foot__meta">Nagpur, India</span>
        </div>
      </footer>
    </div>
  );
}
