"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export const bookingUrl = "https://beingsattvaa.reserveonline.id/book/44";

const links = [
  ["About", "#about"],
  ["Stay", "#stay"],
  ["Retreats", "#retreats"],
  ["Dining", "#dining"],
  ["Healing", "#healing"],
  ["Experiences", "#experiences"],
  ["Gallery", "#gallery"],
  ["Contact", "#contact"],
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="BeingSattvaa home" onClick={() => setOpen(false)}>
        <Image src="/images/logo-colour.png" width={550} height={120} alt="BeingSattvaa" priority />
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="site-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
      </button>
      <nav id="site-navigation" className={open ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
        <div className="nav-links">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>
        <a className="button button-small header-cta" href={bookingUrl} target="_blank" rel="noreferrer">
          Check availability
        </a>
      </nav>
    </header>
  );
}
