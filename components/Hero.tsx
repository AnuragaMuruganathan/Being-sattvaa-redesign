"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Arrow } from "./Arrow";
import { bookingUrl } from "./Header";

const slides = [
  { src: "/images/hero-yoga.webp", alt: "The curved pool and tropical gardens at BeingSattvaa" },
  { src: "/images/hero-pool.webp", alt: "A tranquil Balinese statue beside the retreat pool" },
  { src: "/images/hero-villa.webp", alt: "A rainforest villa surrounded by lush greenery" },
  { src: "/images/hero-garden.webp", alt: "A peaceful suite opening onto the garden" },
];

export function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="home" className="hero frame" aria-label="Welcome to BeingSattvaa">
      <div className="hero-slides">
        {slides.map((slide, index) => (
          <Image
            key={slide.src}
            className={index === active ? "hero-image is-active" : "hero-image"}
            src={slide.src}
            alt={index === active ? slide.alt : ""}
            fill
            priority={index === 0}
            loading={index === 0 ? "eager" : "lazy"}
            sizes="100vw"
          />
        ))}
      </div>
      <div className="hero-shade" />
      <div className="hero-content">
        <h1>A sustainable healing retreat in Ubud, Bali</h1>
        <p>Garden villas, plant-based dining and restorative wellness in the Balinese rainforest.</p>
        <div className="hero-actions">
          <a className="button button-light" href={bookingUrl} target="_blank" rel="noreferrer">
            Check availability <Arrow />
          </a>
          <a className="text-link text-link-light" href="#about">Explore the retreat <Arrow /></a>
        </div>
      </div>
    </section>
  );
}
