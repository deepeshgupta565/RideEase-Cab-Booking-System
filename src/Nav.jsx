
import "./Nav.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import React, { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

function Nav({ onLoginClick, onSignupClick }) {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const logRef = useRef(null);
    const linksRef = useRef(null);
    const actionRef = useRef(null);

    useGSAP(() => {
         const tl = gsap.timeline();
        tl.from(logRef.current, {
            x: -60,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

        tl.from(linksRef.current.querySelectorAll("li"), {
            y: -25,
            opacity: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: "power2.out"
        });

        tl.from(actionRef.current, {
            x: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        });

    });

    return (
        <section className="navbar-section">

            <nav className="navbar">

                <div className="Title" ref={logRef}>
                    <h1>
                        <span>Ride</span>Ease
                    </h1>
                </div>

                <div
                    ref={linksRef}
                    className={`Links ${isMenuOpen ? "active" : ""}`}
                >
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#ride">Ride</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#services">Services</a></li>
                        <li><a href="#reviews">Reviews</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>

                    <div className="Auth">
                        <button className="Login" onClick={onLoginClick}>Login</button>
                        <button className="SignUp" onClick={onSignupClick}>Sign Up</button>
                    </div>
                </div>

                <div className="Nav-actions" ref={actionRef}>

                    <button className="Theme" type="button">
                        <i className="fa-solid fa-sun"></i>
                    </button>

                    <button
                        className="MenuButton"
                        type="button"
                        aria-label="Toggle navigation menu"
                        aria-expanded={isMenuOpen}
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <i className={`fa-solid ${isMenuOpen ? "fa-xmark" : "fa-bars"}`}></i>
                    </button>

                </div>

            </nav>

        </section>
    );
}

export default Nav;
