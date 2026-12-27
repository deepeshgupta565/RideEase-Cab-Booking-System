
import Nav from './Nav';
import Hero from './Hero';
import BookRide from './BookRide';
import About from './About';
import  { useState } from "react";
import AuthModal from "./Auth.jsx";
export default function App() {
  const [authOpen, setAuthOpen] = useState(false);
const [authMode, setAuthMode] = useState("login");

const openAuth = (mode) => {
  setAuthMode(mode);
  setAuthOpen(true);
};
  return (
    <div>
      <Nav 
      onLoginClick={() => openAuth("login")}
    onSignupClick={() => openAuth("signup")}
      />
      <Hero/>
      <BookRide/>
      <About/>
      <AuthModal
    isOpen={authOpen}
    onClose={() => setAuthOpen(false)}
    initialMode={authMode}
  />
      
    </div>
  )
}
