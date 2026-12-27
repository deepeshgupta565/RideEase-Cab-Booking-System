
import React, { useRef } from "react";
import "./About.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function About() {
  const aboutRef = useRef(null);

  useGSAP(
    () => {
      // About Heading Animation
      gsap.from(".about-header", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-header",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      // Car Image Animation
      gsap.from(".about-image", {
        x: -100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-content",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      // Who We Are Text Animation
      gsap.from(".about-text", {
        x: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-content",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      // Mission and Vision Cards Animation
      gsap.fromTo(
  ".purpose-card",
  {
    y: 50,
    autoAlpha: 0,
  },
  {
    y: 0,
    autoAlpha: 1,
    duration: 0.9,
    stagger: 0.25,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".about-purpose",
      start: "top 95%",
      toggleActions: "play none none none",
      once: true,
    },
  }
);

      // Why Choose Us Heading Animation
      gsap.from(".why-header", {
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".why-header",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      // Why Choose Us Cards Animation
      // Why Choose Us Cards Animation
gsap.fromTo(
  ".why-card",
  {
    y: 60,
    autoAlpha: 0,
  },
  {
    y: 0,
    autoAlpha: 1,
    duration: 0.8,
    stagger: 0.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".why-cards",
      start: "top 95%",
      toggleActions: "play none none none",
      once: true,
    },
  }
);
    },
    { scope: aboutRef }
  );

  return (
    <section className="about-section" id="about" ref={aboutRef}>

      {/* About Heading */}
      <div className="about-header">
        <span className="about-tagline">ABOUT RIDE EASE</span>

        <h2>
          Moving People.
          <span> Connecting Journeys.</span>
        </h2>

        <p>
          RideEase is designed to make every journey simple,
          comfortable and convenient. We bring smarter cab
          booking experiences right to your fingertips.
        </p>
      </div>

      {/* Who We Are */}
      <div className="about-content">

        <div className="about-image">
          <img src="/Black-car.jpg" alt="RideEase Luxury Car" />
        </div>

        <div className="about-text">

          <span className="about-small-heading">WHO WE ARE</span>

          <h3>
            Your Journey,
            <span> Our Responsibility.</span>
          </h3>

          <p>
            At RideEase, we believe travelling should be easy,
            reliable and stress-free. Our platform allows users
            to choose their preferred vehicle, calculate estimated
            fares and book rides with just a few clicks.
          </p>

          <p>
            Whether it is a daily commute or a long-distance
            journey, RideEase aims to make every ride a better
            experience.
          </p>

        </div>

      </div>

      {/* Mission and Vision */}
      <div className="about-purpose">

        <div className="purpose-card">
          <div className="purpose-icon">
            <i className="fa-solid fa-bullseye"></i>
          </div>

          <h3>Our Mission</h3>

          <p>
            To make cab booking simple, accessible and convenient
            through a smooth and user-friendly digital experience.
          </p>
        </div>

        <div className="purpose-card">
          <div className="purpose-icon">
            <i className="fa-solid fa-eye"></i>
          </div>

          <h3>Our Vision</h3>

          <p>
            To build a smarter travel experience where every
            journey is comfortable, reliable and hassle-free.
          </p>
        </div>

      </div>

      {/* Why Choose Us */}
      <div className="why-choose-us">

        <div className="why-header">
          <span className="about-tagline">WHY CHOOSE US</span>

          <h2>
            Why RideEase?
          </h2>

          <p>
            Everything you need for a better journey.
          </p>
        </div>

        <div className="why-cards">

          <div className="why-card">
            <i className="fa-solid fa-shield-halved"></i>
            <h3>Reliable Experience</h3>
            <p>
              Enjoy a smooth and dependable booking experience.
            </p>
          </div>

          <div className="why-card">
            <i className="fa-solid fa-wallet"></i>
            <h3>Transparent Pricing</h3>
            <p>
              Check your estimated fare before confirming your ride.
            </p>
          </div>

          <div className="why-card">
            <i className="fa-solid fa-car"></i>
            <h3>Multiple Choices</h3>
            <p>
              Choose from Mini, Sedan and SUV according to your needs.
            </p>
          </div>

          <div className="why-card">
            <i className="fa-solid fa-clock"></i>
            <h3>Easy Booking</h3>
            <p>
              Book your ride easily with just a few simple steps.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
