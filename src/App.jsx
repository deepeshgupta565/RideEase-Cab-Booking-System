
import React, { useState } from "react";

import Nav from "./Nav";
import Hero from "./Hero";
import BookRide from "./BookRide";
import Service from './Service.jsx';
import About from "./About";
import AuthModal from "./Auth.jsx";
import Chatbot from "./Chatbot.jsx";
import './App.css'
import Footer from "./Footer";
export default function App() {

  // Authentication states
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");

  // Chatbot state
  const [chatOpen, setChatOpen] = useState(false);

  // Open Login / Signup
  const openAuth = (mode) => {
    setAuthMode(mode);
    setAuthOpen(true);
  };
  

  return (
    <div>

      <Nav
        onLoginClick={() => openAuth("login")}
        onSignupClick={() => openAuth("signup")}
        onHelpClick={() => setChatOpen(true)}
         
      />

      <Hero />
      <BookRide />
      <About />

      {/* Authentication Modal */}
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        initialMode={authMode}
      />
      {!chatOpen && (
  <button
    className="chat-launcher"
    onClick={() => setChatOpen(true)}
    aria-label="Open RideEase Assistant"
  >
    <i className="fa-solid fa-comments"></i>
  </button>
)}

      {/* AI Chatbot */}
      <Chatbot
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
      />
    <Service/>
    <Footer />
    </div>
  );
}
