
import React, { useRef } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./Service.css";
function Services() {

    const sectionRef = useRef(null);

    // Services Data
    const services = [
        {
            id: 1,
            icon: "fa-city",
            title: "City Rides",
            description:
                "Travel comfortably across the city with reliable rides for your everyday journeys.",
            features: ["Quick Booking", "Comfortable Rides", "Affordable Fares"],
            tag: "Daily Travel"
        },
        {
            id: 2,
            icon: "fa-plane",
            title: "Airport Transfers",
            description:
                "Enjoy hassle-free airport pickups and drop-offs with convenient and comfortable rides.",
            features: ["On-Time Pickup", "Luggage Friendly", "Easy Booking"],
            tag: "Airport Travel"
        },
        {
            id: 3,
            icon: "fa-route",
            title: "Outstation Trips",
            description:
                "Explore new destinations and travel between cities with comfortable outstation rides.",
            features: ["Long Distance", "Flexible Travel", "Comfortable Journey"],
            tag: "Intercity Travel"
        },
        {
            id: 4,
            icon: "fa-clock",
            title: "Hourly Rentals",
            description:
                "Book a cab for multiple hours and enjoy the flexibility to travel at your own pace.",
            features: ["Flexible Hours", "Multiple Stops", "Personal Travel"],
            tag: "Flexible Booking"
        }
    ];

    // GSAP Animation
    useGSAP(() => {

        const tl = gsap.timeline();

        tl.from(".services-tag", {
            y: 25,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out"
        });

        tl.from(".services-heading", {
            y: 35,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out"
        }, "-=0.3");

        tl.from(".services-subtitle", {
            y: 20,
            opacity: 0,
            duration: 0.6
        }, "-=0.4");

        tl.from(".service-card", {
            y: 60,
            opacity: 0,
            scale: 0.95,
            duration: 0.7,
            stagger: 0.15,
            ease: "power3.out"
        }, "-=0.2");

        tl.from(".services-bottom", {
            y: 20,
            opacity: 0,
            duration: 0.6
        }, "-=0.2");

    }, { scope: sectionRef });

    // Book Ride Function
    const handleBookNow = () => {

        const bookingSection = document.getElementById("ride");

        if (bookingSection) {
            bookingSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    };

    return (

        <section
            className="services-section"
            id="services"
            ref={sectionRef}
        >

            {/* Section Heading */}

            <div className="services-header">

                <span className="services-tag">
                    <i className="fa-solid fa-car"></i>
                    OUR SERVICES
                </span>

                <h2 className="services-heading">
                    Travel Your Way.
                    <span> We've Got You Covered.</span>
                </h2>

                <p className="services-subtitle">
                    From everyday city rides to long-distance journeys,
                    RideEase makes every trip simple, comfortable and convenient.
                </p>

            </div>


            {/* Services Cards */}

            <div className="services-container">

                {services.map((service) => (

                    <div
                        className="service-card"
                        key={service.id}
                    >

                        <div className="service-card-top">

                            <div className="service-icon">
                                <i className={`fa-solid ${service.icon}`}></i>
                            </div>

                            <span className="service-tag">
                                {service.tag}
                            </span>

                        </div>


                        <h3>{service.title}</h3>

                        <p className="service-description">
                            {service.description}
                        </p>


                        <div className="service-features">

                            {service.features.map((feature, index) => (

                                <div
                                    className="service-feature"
                                    key={index}
                                >
                                    <i className="fa-solid fa-circle-check"></i>
                                    <span>{feature}</span>
                                </div>

                            ))}

                        </div>


                        <button
                            className="service-book-btn"
                            onClick={handleBookNow}
                        >
                            Book This Service
                            <i className="fa-solid fa-arrow-right"></i>
                        </button>

                    </div>

                ))}

            </div>


            {/* Bottom CTA */}

            <div className="services-bottom">

                <div>
                    <h3>Ready for your next journey?</h3>
                    <p>
                        Book your ride today and experience travel with RideEase.
                    </p>
                </div>

                <button
                    className="services-cta"
                    onClick={handleBookNow}
                >
                    Book Your Ride
                    <i className="fa-solid fa-arrow-right"></i>
                </button>

            </div>

        </section>

    );
}

export default Services;
