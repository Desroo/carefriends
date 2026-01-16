import { useEffect, useMemo, useState } from "react";
import "./App.css";
import logo from "./assets/carefriends-logo.jpeg";

// Gallery images
import g1 from "./assets/gallery/1.jpeg";
import g2 from "./assets/gallery/2.jpeg";
import g3 from "./assets/gallery/3.jpeg";
import g4 from "./assets/gallery/4.jpeg";
import g5 from "./assets/gallery/5.jpeg";
import g6 from "./assets/gallery/6.jpeg";
import g7 from "./assets/gallery/7.jpeg";
import g8 from "./assets/gallery/8.jpeg";
import g9 from "./assets/gallery/9.jpeg";
import g10 from "./assets/gallery/10.jpeg";
import g11 from "./assets/gallery/11.jpeg";
import g12 from "./assets/gallery/12.jpeg";
import g13 from "./assets/gallery/13.jpeg";

export default function App() {
  const whatsappNumber = "94770000000"; // 🔁 change this to your real number (no +, no spaces)

  const message = encodeURIComponent(
    "Hi CareFriends! I’d like to know more about home nursing services."
  );
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`;

  const galleryImages = useMemo(
    () => [
      { src: g1, alt: "Home nursing visit" },
      { src: g2, alt: "Elder care support" },
      { src: g3, alt: "Patient monitoring" },
      { src: g4, alt: "Caregiver assistance" },
      { src: g5, alt: "Post-op care at home" },
      { src: g6, alt: "Friendly care team" },
      { src: g7, alt: "Home nursing visit" },
      { src: g8, alt: "Elder care support" },
      { src: g9, alt: "Patient monitoring" },
      { src: g10, alt: "Caregiver assistance" },
      { src: g11, alt: "Post-op care at home" },
      { src: g12, alt: "Friendly care team" },
      { src: g13, alt: "Friendly care team" },
    ],
    []
  );

  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const lightboxOpen = lightboxIndex >= 0;

  useEffect(() => {
    function onKeyDown(e) {
      if (!lightboxOpen) return;

      if (e.key === "Escape") setLightboxIndex(-1);

      if (e.key === "ArrowRight") {
        setLightboxIndex((i) => (i + 1) % galleryImages.length);
      }

      if (e.key === "ArrowLeft") {
        setLightboxIndex((i) => (i - 1 + galleryImages.length) % galleryImages.length);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, galleryImages.length]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="page">
      {/* HEADER */}
      <header className="header">
        <div className="container headerCenter">
          <button className="logoWrapBtn" onClick={scrollToTop} aria-label="Go to top" type="button">
            <img src={logo} alt="CareFriends Home Nursing" className="logo" />
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero heroBg">
        <div className="container heroInner">
          <h1>Carefriends Team (Homenursing & Caregiving)</h1>
          <p>
            CareFriends provides compassionate, trusted healthcare support at home
            — for elders, patients, and families who need reliable care.
          </p>

          <div className="heroButtons">
            <a className="btn primary" href={whatsappLink} target="_blank" rel="noreferrer">
              WhatsApp Now
            </a>
            <a className="btn ghost" href="#services">
              Our Services
            </a>
          </div>

          <div className="heroBadges">
            <span className="badge">Trusted Caregivers</span>
            <span className="badge">Flexible Scheduling</span>
            <span className="badge">Fast WhatsApp Support</span>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section">
        <div className="container">
          <div className="sectionTitle">
            <h2>Our Services</h2>
            <p className="muted">Reliable, respectful care delivered to your home.</p>
          </div>

          <div className="grid">
            <div className="card">
              <h3>Home Nursing</h3>
              <p>Wound care, injections, vitals monitoring, post-op support.</p>
            </div>
            <div className="card">
              <h3>Elder Care</h3>
              <p>Daily assistance, hygiene support, companionship, routines.</p>
            </div>
            <div className="card">
              <h3>Caregiver Support</h3>
              <p>Short-term and long-term caregivers for home-based care.</p>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="section gallerySection">
        <div className="container">
          <div className="sectionTitle">
            <h2>Gallery</h2>
            <p className="muted">A few moments from our home visits and caregiving support.</p>
          </div>

          <div className="galleryGrid">
            {galleryImages.map((img, idx) => (
              <button
                key={idx}
                className="galleryItem"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open image: ${img.alt}`}
                type="button"
              >
                <img src={img.src} alt={img.alt} loading="lazy" />
                <div className="galleryCaption">{img.alt}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* WHY + CONTACT */}
      <section className="afterSection">
        <div className="container afterInner">
          <div className="afterBlock">
            <h2>Why CareFriends</h2>
            <ul className="list">
              <li>Qualified & trusted caregivers</li>
              <li>Flexible day / night / 24-hour care</li>
              <li>Affordable packages</li>
              <li>Fast WhatsApp support</li>
            </ul>
          </div>

          <div className="afterBlock contactBlock">
            <h2>Contact</h2>
            <p className="muted">Message us on WhatsApp to book a nurse or caregiver.</p>

            <a className="btn primary" href={whatsappLink} target="_blank" rel="noreferrer">
              Chat on WhatsApp
            </a>

            <div className="contactHint">Available for inquiries & bookings.</div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer footerAlt">
        <div className="container">
          <small>© {new Date().getFullYear()} CareFriends. All rights reserved.</small>
        </div>
      </footer>

      {/* WhatsApp floating icon */}
      <a
        className="whatsappFloat"
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <svg className="waIcon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
          <path d="M19.11 17.53c-.28-.14-1.65-.82-1.9-.91-.26-.09-.45-.14-.64.14-.19.28-.73.91-.89 1.1-.16.19-.33.21-.61.07-.28-.14-1.18-.43-2.24-1.38-.83-.74-1.39-1.66-1.55-1.94-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.49.14-.16.19-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.64-1.54-.88-2.12-.23-.55-.47-.48-.64-.49h-.55c-.19 0-.49.07-.75.35-.26.28-.98.96-.98 2.34s1.01 2.71 1.15 2.9c.14.19 1.99 3.03 4.82 4.25.67.29 1.19.46 1.6.59.67.21 1.29.18 1.78.11.54-.08 1.65-.67 1.88-1.31.23-.64.23-1.19.16-1.31-.07-.12-.26-.19-.54-.33z" />
          <path d="M26.67 5.33C23.84 2.5 20.07.94 16.07.94 7.88.94 1.21 7.61 1.21 15.8c0 2.62.69 5.18 2 7.44L1.08 31.06l8-2.1c2.19 1.19 4.66 1.82 7.17 1.82h.01c8.19 0 14.86-6.67 14.86-14.86 0-4-1.56-7.77-4.39-10.59zm-10.6 22.93h-.01c-2.22 0-4.39-.6-6.28-1.72l-.45-.27-4.75 1.25 1.27-4.63-.29-.48c-1.22-1.95-1.86-4.2-1.86-6.52C3.7 8.98 9.25 3.43 16.08 3.43c3.31 0 6.42 1.29 8.76 3.63 2.34 2.34 3.63 5.45 3.63 8.76 0 6.83-5.55 12.38-12.4 12.38z" />
        </svg>
      </a>

      {/* Lightbox */}
      {lightboxOpen && galleryImages.length > 0 && (
        <div className="lightbox" role="dialog" aria-modal="true">
          <button
            className="lightboxBackdrop"
            onClick={() => setLightboxIndex(-1)}
            aria-label="Close"
            type="button"
          />

          <div className="lightboxContent">
            <button
              className="lightboxClose"
              onClick={() => setLightboxIndex(-1)}
              aria-label="Close"
              type="button"
            >
              ✕
            </button>

            <button
              className="lightboxNav left"
              onClick={() =>
                setLightboxIndex((i) => (i - 1 + galleryImages.length) % galleryImages.length)
              }
              aria-label="Previous"
              type="button"
            >
              ‹
            </button>

            <img
              className="lightboxImg"
              src={galleryImages[lightboxIndex].src}
              alt={galleryImages[lightboxIndex].alt}
            />

            <button
              className="lightboxNav right"
              onClick={() => setLightboxIndex((i) => (i + 1) % galleryImages.length)}
              aria-label="Next"
              type="button"
            >
              ›
            </button>

            <div className="lightboxCaption">{galleryImages[lightboxIndex].alt}</div>
          </div>
        </div>
      )}
    </div>
  );
}
