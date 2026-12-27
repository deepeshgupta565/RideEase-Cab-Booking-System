
import React, { useEffect, useRef, useState } from "react";
import "./Auth.css";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

function AuthModal({ isOpen, onClose, initialMode = "login" }) {
  const modalRef = useRef(null);

  const [mode, setMode] = useState(initialMode);
  const [step, setStep] = useState("form");

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");

  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [captchaNumbers, setCaptchaNumbers] = useState({
    first: 4,
    second: 3,
  });

  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpExpiry, setOtpExpiry] = useState(null);

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const isEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const isPhone = (value) =>
    /^[6-9]\d{9}$/.test(value);

  const refreshCaptcha = () => {
    setCaptchaNumbers({
      first: Math.floor(Math.random() * 8) + 1,
      second: Math.floor(Math.random() * 8) + 1,
    });
    setCaptchaAnswer("");
  };

  const showMessage = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    setStep("form");
    setMessage("");
    setPassword("");
    setConfirmPassword("");
    setOtp("");
    setGeneratedOtp("");
    refreshCaptcha();
  };

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setStep("form");
      setMessage("");
      setName("");
      setContact("");
      setPassword("");
      setConfirmPassword("");
      setOtp("");
      setGeneratedOtp("");
      refreshCaptcha();
    }
  }, [isOpen, initialMode]);

  // Close modal using Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  // GSAP modal animation
  useGSAP(
    () => {
      if (!isOpen) return;

      const tl = gsap.timeline();

      tl.fromTo(
        ".auth-overlay",
        { opacity: 0 },
        { opacity: 1, duration: 0.3 }
      );

      tl.fromTo(
        ".auth-modal",
        {
          opacity: 0,
          scale: 0.85,
          y: 40,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.65,
          ease: "back.out(1.5)",
        },
        "-=0.1"
      );

      tl.fromTo(
        ".auth-brand",
        { opacity: 0, x: -25 },
        { opacity: 1, x: 0, duration: 0.45 },
        "-=0.25"
      );

      tl.fromTo(
        ".auth-field",
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.08,
        },
        "-=0.2"
      );
    },
    { scope: modalRef, dependencies: [isOpen, mode, step] }
  );

  const validateContact = () => {
    if (!contact.trim()) {
      showMessage("Please enter your email or mobile number.", "error");
      return false;
    }

    if (!isEmail(contact) && !isPhone(contact)) {
      showMessage("Enter a valid email or 10-digit mobile number.", "error");
      return false;
    }

    return true;
  };

  // LOGIN
  const handleLogin = (event) => {
    event.preventDefault();
    setMessage("");

    if (!validateContact()) return;

    if (!password.trim()) {
      showMessage("Please enter your password.", "error");
      return;
    }

    const correctAnswer =
      captchaNumbers.first + captchaNumbers.second;

    if (Number(captchaAnswer) !== correctAnswer) {
      showMessage("Incorrect CAPTCHA. Please try again.", "error");
      refreshCaptcha();
      return;
    }

    showMessage(
      "CAPTCHA verified. Connect the Spring Boot login API to authenticate your account.",
      "success"
    );
  };

  // SIGN UP - SEND DEMO OTP
  const handleSendOtp = (event) => {
    event.preventDefault();
    setMessage("");

    if (!name.trim()) {
      showMessage("Please enter your full name.", "error");
      return;
    }

    if (!validateContact()) return;

    if (password.length < 8) {
      showMessage("Password must contain at least 8 characters.", "error");
      return;
    }

    if (password !== confirmPassword) {
      showMessage("Passwords do not match.", "error");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const demoOtp = String(
        Math.floor(100000 + Math.random() * 900000)
      );

      setGeneratedOtp(demoOtp);
      setOtpExpiry(Date.now() + 2 * 60 * 1000);
      setStep("otp");
      setLoading(false);

      const destination = isEmail(contact)
        ? "your email address"
        : "your mobile number";

      showMessage(
        `DEMO MODE: OTP ${demoOtp}. Real delivery to ${destination} requires backend integration.`,
        "success"
      );
    }, 700);
  };

  // VERIFY DEMO OTP
  const handleVerifyOtp = (event) => {
    event.preventDefault();
    setMessage("");

    if (!/^\d{6}$/.test(otp)) {
      showMessage("Please enter a valid 6-digit OTP.", "error");
      return;
    }

    if (Date.now() > otpExpiry) {
      showMessage("OTP expired. Please request a new OTP.", "error");
      return;
    }

    if (otp !== generatedOtp) {
      showMessage("Incorrect OTP. Please try again.", "error");
      return;
    }

    setStep("complete");
    setMessage(
      "Demo verification successful! Connect the backend to create your account.",
      "success"
    );
  };

  const handleResendOtp = () => {
    const newOtp = String(
      Math.floor(100000 + Math.random() * 900000)
    );

    setGeneratedOtp(newOtp);
    setOtpExpiry(Date.now() + 2 * 60 * 1000);
    setOtp("");
    showMessage(`DEMO MODE: Your new OTP is ${newOtp}.`, "success");
  };

  if (!isOpen) return null;

  return (
    <div
      className="auth-overlay"
      ref={modalRef}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="auth-modal">

        {/* Close Button */}
        <button
          className="auth-close"
          type="button"
          onClick={onClose}
          aria-label="Close authentication form"
        >
          <i className="fa-solid fa-xmark"></i>
        </button>

        {/* Left Side Branding */}
        <div className="auth-brand">

          <div className="auth-logo">
            <i className="fa-solid fa-car-side"></i>
            <span>RIDE<span>EASE</span></span>
          </div>

          <div className="auth-brand-content">
            <span className="auth-tag">YOUR JOURNEY STARTS HERE</span>

            <h2>
              Every Journey.
              <span> Made Easier.</span>
            </h2>

            <p>
              Travel smarter, book faster and enjoy a comfortable
              journey with RideEase.
            </p>

            <div className="auth-benefit">
              <i className="fa-solid fa-shield-halved"></i>
              <span>Secure Account Access</span>
            </div>

            <div className="auth-benefit">
              <i className="fa-solid fa-location-dot"></i>
              <span>Easy Ride Booking</span>
            </div>

            <div className="auth-benefit">
              <i className="fa-solid fa-clock"></i>
              <span>Save Your Valuable Time</span>
            </div>
          </div>

          <p className="auth-brand-footer">
            © 2026 RideEase. All rights reserved.
          </p>

        </div>

        {/* Right Side Form */}
        <div className="auth-form-area">

          {step === "complete" ? (
            <div className="auth-complete">

              <div className="auth-success-icon">
                <i className="fa-solid fa-check"></i>
              </div>

              <h2>Verification Successful!</h2>

              <p>
                Your contact verification is complete.
                Backend integration is needed to save your account.
              </p>

              <button
                type="button"
                className="auth-primary-btn"
                onClick={() => {
                  switchMode("login");
                  setContact("");
                }}
              >
                Go to Login <i className="fa-solid fa-arrow-right"></i>
              </button>

            </div>
          ) : (
            <>
              <div className="auth-heading">

                <span className="auth-mobile-logo">
                  <i className="fa-solid fa-car-side"></i> RIDEEASE
                </span>

                <span className="auth-mini-tag">
                  {step === "otp" ? "ACCOUNT VERIFICATION" : "WELCOME TO RIDEEASE"}
                </span>

                <h2>
                  {step === "otp"
                    ? "Verify Your OTP"
                    : mode === "login"
                    ? "Welcome Back!"
                    : "Create Account"}
                </h2>

                <p>
                  {step === "otp"
                    ? `Enter the 6-digit code sent to ${contact}.`
                    : mode === "login"
                    ? "Enter your details to access your account."
                    : "Join RideEase and make every journey easier."}
                </p>
              </div>

              {message && (
                <div className={`auth-message ${messageType}`}>
                  {message}
                </div>
              )}

              {/* LOGIN FORM */}
              {step === "form" && mode === "login" && (
                <form onSubmit={handleLogin}>

                  <div className="auth-field">
                    <label>Email or Mobile Number</label>

                    <div className="auth-input-box">
                      <i className="fa-regular fa-user"></i>

                      <input
                        type="text"
                        placeholder="Enter email or mobile number"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="auth-field">
                    <label>Password</label>

                    <div className="auth-input-box">
                      <i className="fa-solid fa-lock"></i>

                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />

                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        <i className={`fa-regular ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
                      </button>
                    </div>
                  </div>

                  <div className="auth-captcha">

                    <div className="captcha-title">
                      <i className="fa-solid fa-shield-halved"></i>
                      Security Verification
                    </div>

                    <div className="captcha-content">
                      <span>
                        {captchaNumbers.first} + {captchaNumbers.second} = ?
                      </span>

                      <input
                        type="number"
                        placeholder="Answer"
                        value={captchaAnswer}
                        onChange={(e) => setCaptchaAnswer(e.target.value)}
                        required
                      />

                      <button
                        type="button"
                        onClick={refreshCaptcha}
                        title="Refresh CAPTCHA"
                      >
                        <i className="fa-solid fa-rotate"></i>
                      </button>
                    </div>

                    <small>Solve this simple calculation to continue.</small>

                  </div>

                  <button
                    type="submit"
                    className="auth-primary-btn"
                  >
                    Login <i className="fa-solid fa-arrow-right"></i>
                  </button>

                  <div className="auth-switch">
                    Don't have an account?
                    <button
                      type="button"
                      onClick={() => switchMode("signup")}
                    >
                      Sign Up
                    </button>
                  </div>

                </form>
              )}

              {/* SIGN UP FORM */}
              {step === "form" && mode === "signup" && (
                <form onSubmit={handleSendOtp}>

                  <div className="auth-field">
                    <label>Full Name</label>

                    <div className="auth-input-box">
                      <i className="fa-regular fa-user"></i>

                      <input
                        type="text"
                        placeholder="Enter your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="auth-field">
                    <label>Email or Mobile Number</label>

                    <div className="auth-input-box">
                      <i className="fa-regular fa-envelope"></i>

                      <input
                        type="text"
                        placeholder="Enter email or 10-digit mobile"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="auth-field">
                    <label>Password</label>

                    <div className="auth-input-box">
                      <i className="fa-solid fa-lock"></i>

                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Minimum 8 characters"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />

                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        <i className={`fa-regular ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
                      </button>
                    </div>
                  </div>

                  <div className="auth-field">
                    <label>Confirm Password</label>

                    <div className="auth-input-box">
                      <i className="fa-solid fa-lock"></i>

                      <input
                        type="password"
                        placeholder="Confirm your password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="auth-primary-btn"
                    disabled={loading}
                  >
                    {loading ? "Please wait..." : "Send Verification OTP"}
                    {!loading && <i className="fa-solid fa-paper-plane"></i>}
                  </button>

                  <div className="auth-switch">
                    Already have an account?
                    <button
                      type="button"
                      onClick={() => switchMode("login")}
                    >
                      Login
                    </button>
                  </div>

                </form>
              )}

              {/* OTP VERIFICATION */}
              {step === "otp" && (
                <form onSubmit={handleVerifyOtp}>

                  <div className="otp-icon">
                    <i className="fa-solid fa-envelope-open-text"></i>
                  </div>

                  <div className="auth-field">
                    <label>Enter 6-Digit OTP</label>

                    <div className="auth-input-box otp-input">
                      <i className="fa-solid fa-key"></i>

                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength="6"
                        placeholder="000000"
                        value={otp}
                        onChange={(e) =>
                          setOtp(e.target.value.replace(/\D/g, ""))
                        }
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="auth-primary-btn"
                  >
                    Verify OTP <i className="fa-solid fa-check"></i>
                  </button>

                  <button
                    type="button"
                    className="auth-resend-btn"
                    onClick={handleResendOtp}
                  >
                    Resend OTP
                  </button>

                  <div className="auth-switch">
                    <button
                      type="button"
                      onClick={() => switchMode("signup")}
                    >
                      <i className="fa-solid fa-arrow-left"></i> Back to Sign Up
                    </button>
                  </div>

                </form>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default AuthModal;
