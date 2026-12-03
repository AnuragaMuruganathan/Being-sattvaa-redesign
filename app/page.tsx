import Image from "next/image";
import { Arrow } from "@/components/Arrow";
import { Header, bookingUrl } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { StayExplorer } from "@/components/StayExplorer";

const retreats = [
  { name: "Heal at BeingSattvaa", duration: "3 days / 2 nights", details: "Daily yoga, rice paddy trek and a signature Balinese massage." },
  { name: "Romance at BeingSattvaa", duration: "4 days / 3 nights", details: "A candlelight dinner, couple's experiences and a full-day tour." },
  { name: "Destress at BeingSattvaa", duration: "8 days / 7 nights", details: "Yoga, meditation, forest bathing, spa treatments and river rafting." },
  { name: "Bali Adventure", duration: "8 days / 7 nights", details: "Volcano trekking, village cycling and daily wellness rituals." },
  { name: "Total Bali Experience", duration: "8 days / 7 nights", details: "Waterfalls, temples, rice terraces, spa therapies and daily yoga." },
];

const treatments = [
  { name: "Breathwork & meditation", text: "Guided practices for mental calm, emotional balance and renewed energy." },
  { name: "Sound healing & Yoga Nidra", text: "Chakra bowls, sacred mudras and deep guided relaxation." },
  { name: "Pranic healing & acupuncture", text: "Gentle therapies that encourage balance and the body's natural flow." },
  { name: "Balinese body therapies", text: "Signature massage, river stone rituals, natural facials and herbal scrubs." },
];

const experiences = [
  { name: "Begin with nature", text: "Sunrise yoga, garden walks and quiet moments among rice fields.", image: "/images/experience-nature.webp", alt: "Sunlight filtering through palms over the rice fields" },
  { name: "Discover Balinese culture", text: "Temple visits, traditional dance, crafts and village experiences.", image: "/images/experience-yoga.webp", alt: "A traditional Balinese dance performance" },
  { name: "Explore your way", text: "Custom tours, rainforest treks, cycling and hidden waterfalls.", image: "/images/experience-bali.webp", alt: "A traditional Balinese gateway framed by tropical mountains" },
];

const gallery = [
  { src: "/images/gallery-pool.webp", alt: "The retreat pool and open-air pavilion", className: "gallery-wide" },
  { src: "/images/gallery-retreat.webp", alt: "A group yoga session in the pavilion", className: "gallery-standard" },
  { src: "/images/gallery-one.webp", alt: "A bright and restful garden villa bedroom", className: "gallery-standard" },
  { src: "/images/gallery-five.webp", alt: "Open-air dining beside the pool", className: "gallery-standard" },
  { src: "/images/gallery-eleven.webp", alt: "A lush path through the retreat gardens", className: "gallery-standard" },
  { src: "/images/gallery-seventeen.webp", alt: "A warm spa treatment room", className: "gallery-wide" },
];

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Resort",
    name: "BeingSattvaa",
    description: "A sustainable healing retreat in Ubud, Bali.",
    telephone: "+65 9111 5642",
    email: "renuka@beingsattvaa.com.sg",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jalan Raya Kendran, Banjar Kepitu, Desa Kendran",
      addressLocality: "Ubud",
      addressRegion: "Bali",
      postalCode: "80561",
      addressCountry: "ID",
    },
  };

  return (
    <>
      <Header />
      <main>
        <Hero />

        <section id="about" className="section section-about frame">
          <div className="about-copy">
            <h2>Dedicated to your complete wellbeing</h2>
            <p className="lead">An intimate eco-friendly retreat where you can reconnect with yourself, nature and the people around you.</p>
            <div className="about-features">
              <span>Balinese garden villas</span>
              <span>Yoga & healing rituals</span>
              <span>Fresh vegetarian cuisine</span>
            </div>
            <a className="text-link" href="#stay">Find your garden villa <Arrow /></a>
          </div>
          <div className="about-images">
            <div className="about-image-main"><Image src="/images/about-aerial.webp" alt="Emerald rice terraces surrounding BeingSattvaa" fill sizes="(max-width: 900px) 100vw, 48vw" /></div>
            <div className="about-image-detail"><Image src="/images/about-garden.webp" alt="A white bench surrounded by tropical planting" fill sizes="(max-width: 900px) 50vw, 20vw" /></div>
            <p>Nature & you,<br />in complete harmony.</p>
          </div>
        </section>

        <section id="stay" className="section section-stay frame">
          <div className="section-heading heading-inline">
            <h2>Your sanctuary in the rainforest</h2>
            <p>Individually designed villas and suites with the quiet of nature at your door.</p>
          </div>
          <StayExplorer />
        </section>

        <section id="retreats" className="section section-retreats frame">
          <div className="retreat-visual">
            <div className="retreat-image"><Image src="/images/gallery-retreat.webp" alt="A group wellness session overlooking the rainforest" fill sizes="(max-width: 900px) 100vw, 40vw" /></div>
            <p>Pre-booked experiences for individuals, couples and retreat groups.</p>
          </div>
          <div className="retreat-content">
            <div className="section-heading">
              <h2>Retreats made for renewal</h2>
              <p>Thoughtful stays that bring together accommodation, nourishing food, healing and Bali.</p>
            </div>
            <div className="retreat-list">
              {retreats.map((retreat) => (
                <a key={retreat.name} href={bookingUrl} target="_blank" rel="noreferrer" className="retreat-item">
                  <div><h3>{retreat.name}</h3><p>{retreat.details}</p></div>
                  <span>{retreat.duration}</span><Arrow />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="dining" className="section section-dining frame">
          <div className="dining-copy">
            <h2>The BeingSattvaa kitchen</h2>
            <p className="lead">Plant-based, predominantly organic and locally sourced. Every meal is part of your wellbeing.</p>
            <p>Indian, Indonesian, Western and Mediterranean flavours are served beside the rainforest, with vegetarian, vegan and gluten-free choices.</p>
            <a className="text-link" href="mailto:renuka@beingsattvaa.com.sg?subject=Dining%20at%20BeingSattvaa">Ask about dining <Arrow /></a>
          </div>
          <div className="dining-main"><Image src="/images/dining-main.webp" alt="A carefully plated plant-based dish at Annam restaurant" fill sizes="(max-width: 900px) 100vw, 42vw" /></div>
          <div className="dining-details">
            <div><Image src="/images/dining-detail.webp" alt="Fresh seasonal ingredients prepared in the BeingSattvaa kitchen" fill sizes="(max-width: 900px) 50vw, 20vw" /></div>
            <div><Image src="/images/dining-table.webp" alt="A colourful garden-inspired vegetarian salad" fill sizes="(max-width: 900px) 50vw, 20vw" /></div>
            <p>Fresh from the garden.<br />Full of flavour.</p>
          </div>
        </section>

        <section id="healing" className="section section-healing frame">
          <div className="healing-images">
            <div className="healing-main"><Image src="/images/healing-spa.webp" alt="A serene spa treatment room opening onto the forest" fill sizes="(max-width: 900px) 100vw, 38vw" /></div>
            <div className="healing-small"><Image src="/images/healing-yoga.webp" alt="A guided yoga practice in the open-air pavilion" fill sizes="(max-width: 900px) 50vw, 20vw" /></div>
          </div>
          <div className="healing-content">
            <div className="section-heading">
              <h2>Serenity Healing Centre</h2>
              <p>Experienced therapists guide treatments for physical, mental and emotional wellbeing.</p>
            </div>
            <div className="treatment-grid">
              {treatments.map((treatment) => (
                <article key={treatment.name}><h3>{treatment.name}</h3><p>{treatment.text}</p></article>
              ))}
            </div>
            <a className="button button-dark" href="mailto:renuka@beingsattvaa.com.sg?subject=Healing%20retreat%20enquiry">Plan your healing retreat <Arrow /></a>
          </div>
        </section>

        <section id="experiences" className="section section-experiences frame">
          <div className="section-heading heading-inline">
            <h2>Activities for mind, body & soul</h2>
            <p>Begin slowly, explore deeply and experience Ubud at your own pace.</p>
          </div>
          <div className="experience-grid">
            {experiences.map((experience) => (
              <article key={experience.name} className="experience-card">
                <div><Image src={experience.image} alt={experience.alt} fill sizes="(max-width: 900px) 100vw, 33vw" /></div>
                <h3>{experience.name}</h3><p>{experience.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="gallery" className="section section-gallery frame">
          <div className="section-heading heading-inline">
            <h2>A closer look at BeingSattvaa</h2>
            <p>Days shaped by nature, thoughtful spaces and time for yourself.</p>
          </div>
          <div className="gallery-grid">
            {gallery.map((image, index) => (
              <div key={image.src} className={image.className}>
                <Image src={image.src} alt={image.alt} fill loading={index < 2 ? "eager" : "lazy"} sizes="(max-width: 700px) 100vw, 40vw" />
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section section-contact frame last-frame">
          <div className="contact-photo"><Image src="/images/contact-ubud.webp" alt="The rice terraces and rainforest around Ubud" fill sizes="(max-width: 900px) 100vw, 44vw" /></div>
          <div className="contact-content">
            <h2>Come experience BeingSattvaa</h2>
            <p>Tell us what you need. We will help you plan a stay, wellness retreat or group experience.</p>
            <div className="contact-actions">
              <a className="button button-dark" href={bookingUrl} target="_blank" rel="noreferrer">Check availability <Arrow /></a>
              <a className="text-link" href="mailto:renuka@beingsattvaa.com.sg">Email Renuka <Arrow /></a>
            </div>
            <address>
              <span>Jalan Raya Kendran, Banjar Kepitu<br />Desa Kendran, Ubud, Bali 80561</span>
              <span><a href="tel:+6591115642">+65 9111 5642</a><br /><a href="tel:+623618493701">+62 361 8493701</a></span>
            </address>
            <div className="distance-list"><span>Ubud centre — 15 min</span><span>Airport — 90 min</span><span>Sanur — 40 min</span></div>
            <a className="text-link" href="https://www.google.com/maps/search/?api=1&query=BeingSattvaa+Ubud+Bali" target="_blank" rel="noreferrer">Open in Google Maps <Arrow /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#home" aria-label="Back to BeingSattvaa home"><Image src="/images/logo-colour.png" width={550} height={120} alt="BeingSattvaa" /></a>
        <nav aria-label="Footer navigation"><a href="#about">About</a><a href="#stay">Stay</a><a href="#retreats">Retreats</a><a href="#contact">Contact</a></nav>
        <div className="footer-contact"><a href="mailto:info@beingsattvaa.com.sg">info@beingsattvaa.com.sg</a><span>© 2026 Sattvaa Pte. Ltd.</span></div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </>
  );
}
