import React, { useRef } from "react";
import "./Hero.css";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "@fortawesome/fontawesome-free/css/all.min.css";

function Hero() {
  const taglineRef = useRef(null);
  const headingRef = useRef(null);
  const descRef = useRef(null);
  const buttonsRef = useRef(null);
  const imageRef = useRef(null);

  // Scroll to Booking Section
  const handleBookRide = () => {
    document.getElementById("ride")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  // GSAP Animation
  useGSAP(() => {
    const tl = gsap.timeline();

    tl.from(taglineRef.current, {
      x: -50,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out",
    })
      .from(headingRef.current, {
        x: -60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      })
      .from(descRef.current, {
        y: 25,
        opacity: 0,
        duration: 0.6,
      })
    .from(".book-ride-btn", {
  y: 20,
  opacity: 0,
  duration: 0.5,
})
      .from(
        imageRef.current,
        {
          x: 100,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        },
        "-=0.5"
      );
  }, { dependencies: [] });

  return (
    <section className="hero-section" id="home">

      <div className="hero-content">

        <span className="hero-tagline" ref={taglineRef}>
          Your Ride, Our Priority
        </span>

        <h1 ref={headingRef}>
          Ride Smarter.
          <span> Travel Better.</span>
        </h1>

        <p ref={descRef}>
          Book your ride in just a few clicks and enjoy
          a smooth, safe and comfortable journey with RideEase.
        </p>

        <div className="hero-buttons" ref={buttonsRef}>
          <button
            type="button"
            className="book-ride-btn"
            onClick={handleBookRide}
          >
            Book a Ride
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>

      </div>

      <div className="hero-image" ref={imageRef}>
        <img src="/Black-car.jpg" alt="RideEase Car" />
      </div>

    </section>
  );
}

export default Hero;