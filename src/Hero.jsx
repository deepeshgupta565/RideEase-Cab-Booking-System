
import React, { useRef } from "react";
import "./Hero.css";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

function Hero() {

  const taglineRef = useRef(null);
  const headingRef = useRef(null);
  const descRef = useRef(null);
  const buttonsRef = useRef(null);
  const imageRef = useRef(null);

  useGSAP(() => {

    const tl = gsap.timeline();

    tl.from(taglineRef.current, {
      x: -50,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out"
    })

    .from(headingRef.current, {
      x: -60,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out"
    })

    .from(descRef.current, {
      y: 25,
      opacity: 0,
      duration: 0.6
    })

    .from(buttonsRef.current.children, {
      y: 20,
      opacity: 0,
      stagger: 0.2,
      duration: 0.5
    })

    .from(imageRef.current, {
      x: 100,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    }, "-=0.5");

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
          <button>Book a Ride</button>
          <button>Watch Demo</button>
        </div>

      </div>

      <div className="hero-image" ref={imageRef}>
        <img
          src="/car-image.png"
          alt="RideEase Car"
        />
      </div>

    </section>
  );
}

export default Hero;
