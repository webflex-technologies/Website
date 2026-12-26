"use client";
import { useEffect, useRef, useState } from "react";

const nav = [
  ["services", "Services"],
  ["solutions", "Solutions"],
  ["concepts", "Concepts"],
  ["who", "Who we help"],
  ["why", "Why WebFlex"],
  ["process", "Process"],
  ["about", "About"],
  ["contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header>
      <div className="header-bar">
        <a className="logo" href="#home" onClick={() => setOpen(false)}>
          <img src="/icon.svg" alt="" width="32" height="32" />
          WebFlex
        </a>
        <button
          type="button"
          className={`menu-toggle${open ? " open" : ""}`}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {open && (
        <div
          className="nav-backdrop"
          aria-hidden="true"
          onClick={() => setOpen(false)}
        />
      )}

      <nav
        ref={drawerRef}
        id="mobile-nav"
        className={open ? "open" : undefined}
        aria-label="Main"
      >
        <div className="nav-drawer-head">
          <span className="nav-drawer-title">Menu</span>
          <button
            type="button"
            className="nav-close"
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
          >
            ✕
          </button>
        </div>
        {nav.map(([id, t]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
            {t}
          </a>
        ))}
      </nav>
    </header>
  );
}
