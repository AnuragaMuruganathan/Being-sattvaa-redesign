"use client";

import Image from "next/image";
import { useState } from "react";
import { Arrow } from "./Arrow";
import { bookingUrl } from "./Header";

const rooms = [
  {
    name: "Sattvaa Queen Pavilion",
    short: "Queen pavilion",
    image: "/images/stay-queen.webp",
    alt: "Teak four-poster bed in a Sattvaa Queen Pavilion",
    size: "50 m²",
    guests: "2 guests",
    description: "A private terrace, tropical garden bathroom and Indonesian teak furnishings.",
  },
  {
    name: "Two Bedroom Duplex Pavilion",
    short: "Duplex pavilion",
    image: "/images/stay-duplex.webp",
    alt: "Warm duplex pavilion bedroom with garden views",
    size: "100 m²",
    guests: "4 guests",
    description: "Two private bedrooms on separate levels, designed for families and shared stays.",
  },
  {
    name: "Dedari Pool Suite",
    short: "Dedari pool suite",
    image: "/images/stay-dedari.webp",
    alt: "Dedari Pool Suite with a canopy bed and forest-facing windows",
    size: "70 m²",
    guests: "2 guests",
    description: "A secluded rainforest suite with a private plunge pool, terrace and window seat.",
  },
  {
    name: "Surya Suite",
    short: "Surya suite",
    image: "/images/stay-surya.webp",
    alt: "Surya Suite bedroom with teak accents and bright windows",
    size: "70 m²",
    guests: "Up to 5 guests",
    description: "Two bedrooms, a living area and terrace gazebos overlooking the adjoining forest.",
  },
];

export function StayExplorer() {
  const [active, setActive] = useState(0);
  const room = rooms[active];
  const tabId = `stay-tab-${active}`;
  const panelId = `stay-panel-${active}`;

  return (
    <div className="stay-explorer">
      <div className="room-tabs" role="tablist" aria-label="Villa accommodation">
        {rooms.map((item, index) => (
          <button
            key={item.name}
            id={`stay-tab-${index}`}
            role="tab"
            aria-selected={index === active}
            aria-controls={`stay-panel-${index}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
              event.preventDefault();
              const next = event.key === "ArrowDown" ? (index + 1) % rooms.length : (index + rooms.length - 1) % rooms.length;
              setActive(next);
              document.getElementById(`stay-tab-${next}`)?.focus();
            }}
          >
            <span>{item.short}</span><Arrow />
          </button>
        ))}
      </div>
      <div className="room-photo" id={panelId} role="tabpanel" aria-labelledby={tabId}>
        <Image key={room.image} src={room.image} alt={room.alt} fill sizes="(max-width: 900px) 100vw, 43vw" />
      </div>
      <div className="room-details">
        <h3>{room.name}</h3>
        <div className="room-facts"><span>{room.size}</span><span>{room.guests}</span></div>
        <p>{room.description}</p>
        <ul>
          <li>WiFi and daily breakfast</li>
          <li>Coffee and tea facilities</li>
          <li>Non-smoking accommodation</li>
        </ul>
        <a className="text-link" href={bookingUrl} target="_blank" rel="noreferrer">Book this stay <Arrow /></a>
      </div>
    </div>
  );
}
