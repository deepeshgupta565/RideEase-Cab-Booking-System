
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./Footer.css";

export default function Footer({ onHelpClick }) {
  const footerRef = useRef(null);

  // GSAP Animation
  useGSAP(
    () => {
      gsap.from(".footer-animate", {
        y: 45,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.2,
      });
    },
    { scope: footerRef }
  );

  // Smooth Scroll Function
  const handleNavigation = (e, target) => {
    e.preventDefault();

    if (target === "help" && onHelpClick) {
      onHelpClick();
      return;
    }

    if (target === "home") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    const section = document.getElementById(target);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // Back To Top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const quickLinks = [
    { name: "Home", id: "home" },
    { name: "About Us", id: "about" },
    { name: "Our Services", id: "service" },
    { name: "Reviews", id: "reviews" },
    { name: "Help & Support", id: "help" },
  ];

  const services = [
    "Mini Rides",
    "Sedan Rides",
    "SUV Rides",
    "Airport Transfers",
  ];

  return (
    <footer className="ride-footer" ref={footerRef}>

      {/* Main Footer */}
      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-brand footer-animate">

          <a
            href="#home"
            className="footer-logo"
            onClick={(e) => handleNavigation(e, "home")}
          >
            Ride<span>Ease</span>
            <span className="footer-logo-dot">.</span>
          </a>

          <p className="footer-description">
            Your journey, our priority. Experience safe,
            comfortable and affordable rides with RideEase.
            Travel smarter and reach your destination with ease.
          </p>

          <button
            className="footer-book-btn"
            onClick={(e) => handleNavigation(e, "ride")}
          >
            Book Your Ride <span>→</span>
          </button>

        </div>

        {/* Quick Links */}
        <div className="footer-column footer-animate">

          <h3>Quick Links</h3>

          <ul>
            {quickLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => handleNavigation(e, link.id)}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

        </div>

        {/* Services */}
        <div className="footer-column footer-animate">

          <h3>Our Services</h3>

          <ul>
            {services.map((service) => (
              <li key={service}>
                <a
                  href="#ride"
                  onClick={(e) => handleNavigation(e, "ride")}
                >
                  {service}
                </a>
              </li>
            ))}
          </ul>

        </div>

        {/* Contact Section */}
        <div className="footer-column footer-contact footer-animate">

          <h3>Get In Touch</h3>

          <p>
            Have a question or need assistance with your ride?
            Our Help section is here for you.
          </p>

          <button
            className="footer-help-btn"
            onClick={() => {
              if (onHelpClick) {
                onHelpClick();
              } else {
                document.getElementById("help")?.scrollIntoView({
                  behavior: "smooth",
                });
              }
            }}
          >
            Contact Support <span>→</span>
          </button>

          <div className="footer-socials">

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              IG
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              IN
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              GH
            </a>

          </div>

        </div>

      </div>

      {/* Footer Divider */}
      <div className="footer-divider"></div>

      {/* Bottom Footer */}
      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} RideEase.
          All Rights Reserved.
        </p>

        <p className="footer-made">
          Made with <span>♥</span> for better journeys.
        </p>

        <button
          className="back-to-top"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to Top"
        >
          ↑
        </button>

      </div>

    </footer>
  );
}
