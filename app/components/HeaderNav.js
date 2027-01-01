"use client";

import { useEffect, useRef, useState } from "react";
import { MENU, LEGAL } from "../../lib/nav";

// Open the dropdown on hover only with a mouse; on phones it opens on tap.
const canHover = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (min-width: 901px)").matches;

export default function HeaderNav() {
  const [open, setOpen] = useState(false); // mobile menu
  const [legal, setLegal] = useState(false); // Legal Pages dropdown
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setLegal(false);
        setOpen(false);
      }
    };
    const esc = (e) => {
      if (e.key === "Escape") {
        setLegal(false);
        setOpen(false);
      }
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", esc);
    };
  }, []);

  return (
    <div className="nav-wrap" ref={ref}>
      <button
        type="button"
        className="menu-btn"
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen(!open)}
      >
        <span className="burger" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        Menu
      </button>
      <nav id="main-nav" className={`nav${open ? " is-open" : ""}`} aria-label="Main">
        {MENU.map((m) => (
          <a key={m.href} href={m.href} onClick={() => setOpen(false)}>
            {m.label}
          </a>
        ))}
        <div
          className={`dropdown${legal ? " is-open" : ""}`}
          onMouseEnter={() => canHover() && setLegal(true)}
          onMouseLeave={() => canHover() && setLegal(false)}
        >
          <button type="button" className="dropdown-btn" aria-expanded={legal} onClick={() => setLegal(!legal)}>
            Legal Pages
          </button>
          <div className="dropdown-menu">
            {LEGAL.map((m) => (
              <a key={m.href} href={m.href}>
                {m.label}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}
