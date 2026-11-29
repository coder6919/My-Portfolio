/* Night Index prototype — progressive enhancement only.
   Everything below is optional: the page reads and navigates without it. */
(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  const desktop = window.matchMedia("(min-width: 901px)");

  /* ---------- sticky masthead ---------- */
  const masthead = document.getElementById("masthead");
  let ticking = false;

  const onScroll = () => {
    const y = window.scrollY;
    masthead.classList.toggle("is-condensed", y > 24);

    if (!reduce.matches && desktop.matches) {
      const name = document.querySelector(".hero-name");
      const rail = document.querySelector(".hero-rail");
      const p = Math.min(y / 300, 1);
      if (name) {
        name.style.transform = `translateY(${(-24 * p).toFixed(2)}px)`;
        name.style.opacity = String(1 - 0.4 * p);
      }
      if (rail) rail.style.opacity = String(1 - 0.55 * p);
    }

    document.querySelectorAll(".plate-inner").forEach((el) => {
      if (reduce.matches || !desktop.matches) {
        el.style.transform = "";
        return;
      }
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
      const mid = r.top + r.height / 2;
      const delta = (mid - window.innerHeight / 2) / window.innerHeight;
      const shift = Math.max(-1, Math.min(1, delta)) * Math.min(r.height * 0.035, 22);
      el.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
    });

    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  /* ---------- reveals ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce.matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  /* ---------- mobile menu ---------- */
  const menuBtn = document.getElementById("menuBtn");
  const menu = document.getElementById("mobileMenu");
  const menuLabel = menuBtn.querySelector(".menu-label");
  let lastFocus = null;

  const focusables = () => menu.querySelectorAll('a[href], button:not([disabled])');

  const openMenu = () => {
    lastFocus = document.activeElement;
    menu.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    if (menuLabel) menuLabel.textContent = "Close";
    document.body.style.overflow = "hidden";
    const first = focusables()[0];
    if (first) first.focus();
  };

  const closeMenu = (restore = true) => {
    menu.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    if (menuLabel) menuLabel.textContent = "Menu";
    document.body.style.overflow = "";
    if (restore && lastFocus) lastFocus.focus();
  };

  menuBtn.addEventListener("click", () => {
    if (menu.hidden) openMenu();
    else closeMenu();
  });

  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeMenu(false);
  });

  document.addEventListener("keydown", (e) => {
    if (menu.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeMenu();
      return;
    }
    if (e.key !== "Tab") return;
    const items = Array.from(focusables()).filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (!menu.hidden && window.innerWidth > 900) closeMenu(false);
  });

  /* ---------- resume popover ---------- */
  const resume = document.querySelector(".resume");
  document.addEventListener("click", (e) => {
    if (resume && resume.open && !resume.contains(e.target)) resume.open = false;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && resume && resume.open) {
      resume.open = false;
      resume.querySelector("summary").focus();
    }
  });

  /* ---------- hover previews (fine pointer only) ---------- */
  const preview = document.getElementById("preview");
  let previewTimer = null;

  if (preview && fine.matches) {
    document.querySelectorAll(".row[data-preview]").forEach((row) => {
      row.addEventListener("mouseenter", () => {
        const tpl = document.getElementById(row.dataset.preview);
        if (!tpl) return;
        preview.innerHTML = "";
        preview.appendChild(tpl.content.cloneNode(true));
        clearTimeout(previewTimer);
        previewTimer = setTimeout(() => preview.classList.add("is-on"), 40);
      });
      row.addEventListener("mousemove", (e) => {
        const w = 280;
        const x = Math.min(e.clientX + 28, window.innerWidth - w - 16);
        const y = Math.max(120, Math.min(e.clientY, window.innerHeight - 110));
        preview.style.left = `${Math.max(16, x)}px`;
        preview.style.top = `${y}px`;
      });
      row.addEventListener("mouseleave", () => {
        clearTimeout(previewTimer);
        preview.classList.remove("is-on");
      });
    });
  }

  /* ---------- copy email ---------- */
  const copyBtn = document.getElementById("copyBtn");
  const status = document.getElementById("copyStatus");
  const email = "ssaifssyed17@gmail.com";

  if (copyBtn && status) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);
        status.textContent = "Copied — ssaifssyed17@gmail.com";
        copyBtn.textContent = "Copied";
      } catch {
        status.textContent = "Copy failed — select the address manually.";
      }
      setTimeout(() => {
        status.textContent = "";
        copyBtn.textContent = "Copy";
      }, 2600);
    });
  }
})();
