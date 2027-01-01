
import React, { useState, useRef, useEffect } from "react";
import "./Chatbot.css";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

function Chatbot({ isOpen, onClose }) {

  // States
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! 👋 Welcome to RideEase. I'm your virtual assistant. How can I help you today?"
    }
  ]);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // References
  const chatRef = useRef(null);
  const headerRef = useRef(null);
  const messagesRef = useRef(null);
  const inputRef = useRef(null);
  const timeoutRef = useRef(null);

  // Quick Questions
  const quickQuestions = [
    "How to book a ride?",
    "How to cancel my ride?",
    "How to track my ride?",
    "What are the payment methods?"
  ];

  // GSAP Animation
  useGSAP(() => {
    if (isOpen && chatRef.current) {
      const tl = gsap.timeline();

      tl.fromTo(
        chatRef.current,
        {
          opacity: 0,
          y: 50,
          scale: 0.9
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          ease: "power3.out"
        }
      );

      tl.from(
        [headerRef.current, messagesRef.current, inputRef.current],
        {
          opacity: 0,
          y: 15,
          duration: 0.4,
          stagger: 0.1
        },
        "-=0.2"
      );
    }
  }, { dependencies: [isOpen] });

  // Smart Bot Response
  
const getBotResponse = (message) => {
  const text = message.toLowerCase().trim();

  // Greeting
  if (/\b(hi|hello|hey|hii|good morning|good evening)\b/.test(text)) {
    return "Hello! 😊 Welcome to RideEase. How can I help you today?";
  }

  // Cancellation - Keep this before booking
  if (
    text.includes("cancel") ||
    text.includes("cancellation")
  ) {
    return "You can cancel your ride from the booking details section. Select your active booking and choose Cancel Ride. Cancellation charges may apply depending on the booking policy.";
  }

  // Tracking
  if (
    text.includes("track") ||
    text.includes("location") ||
    text.includes("where is my driver")
  ) {
    return "You can track your ride using your Booking ID in the Track Ride section. Live tracking will be available once your ride is confirmed and tracking is connected.";
  }

  // Payment
  if (
    text.includes("payment") ||
    text.includes("pay") ||
    text.includes("upi") ||
    text.includes("cash") ||
    text.includes("money")
  ) {
    return "RideEase plans to support multiple payment options, including UPI and online payments. Available payment methods will be displayed during booking.";
  }

  // Fare
  if (
    text.includes("fare") ||
    text.includes("price") ||
    text.includes("cost") ||
    text.includes("charge")
  ) {
    return "Your ride fare depends on pickup location, destination, distance and selected vehicle. You can check the estimated fare in the Book Ride section.";
  }

  // Safety
  if (
    text.includes("safe") ||
    text.includes("safety") ||
    text.includes("emergency")
  ) {
    return "Your safety matters to us! Please verify your driver's details before starting your journey. In an emergency, contact local emergency services.";
  }

  // Driver
  if (text.includes("driver") || text.includes("rider")) {
    return "You can check your assigned driver's details in your confirmed booking information.";
  }

  // Support
  if (
    text.includes("help") ||
    text.includes("support") ||
    text.includes("problem")
  ) {
    return "I'm here to help! You can ask me about ride booking, cancellation, tracking, payments, fares or driver details.";
  }

  // Booking
  if (
    text.includes("book") ||
    text.includes("ride") ||
    text.includes("cab") ||
    text.includes("taxi")
  ) {
    return `Booking a ride with RideEase is easy! 🚕

1. Open the Book Ride section.
2. Enter your pickup location.
3. Enter your destination.
4. Select your preferred ride.
5. Confirm your booking.

Enjoy your journey with RideEase!`;
  }

  // Thanks
  if (text.includes("thank") || text.includes("thanks")) {
    return "You're most welcome! 😊 Thank you for choosing RideEase.";
  }

  // Goodbye
  if (text.includes("bye") || text.includes("goodbye")) {
    return "Goodbye! 👋 Have a safe and wonderful journey with RideEase.";
  }

  // Default
  return "I'm sorry, I couldn't understand your question. Could you please ask about ride booking, payment, tracking or cancellation?";
};

  // Send Message
  const handleSend = (customMessage) => {
    const messageText = (customMessage || input).trim();

    if (!messageText || isTyping) return;

    const userMessage = {
      sender: "user",
      text: messageText
    };

    setMessages((prev) => [
      ...prev,
      userMessage
    ]);

    setInput("");
    setIsTyping(true);

    timeoutRef.current = setTimeout(() => {
      const response = getBotResponse(messageText);

      const botMessage = {
        sender: "bot",
        text: response
      };

      setMessages((prev) => [
        ...prev,
        botMessage
      ]);

      setIsTyping(false);
    }, 1200);
  };

  // Handle Enter Key
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Clear Chat
  const handleClearChat = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    setMessages([
      {
        sender: "bot",
        text: "Chat cleared! 👋 How can I help you?"
      }
    ]);

    setIsTyping(false);
  };

  // Auto Scroll
  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop =
        messagesRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Lock Background Scrolling
  useEffect(() => {
    if (!isOpen) return;

    const scrollY = window.scrollY;

    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";

    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.width = "";

      window.scrollTo(0, scrollY);
    };
  }, [isOpen]);

  // Close Chatbot
  if (!isOpen) return null;

  return (
    <div className="chatbot-overlay">

      <div
        className="chatbot-window"
        ref={chatRef}
      >

        {/* Header */}
        <div
          className="chatbot-header"
          ref={headerRef}
        >

          <div className="chatbot-brand">

            <div className="chatbot-avatar">
              <i className="fa-solid fa-headset"></i>
            </div>

            <div className="chatbot-info">
              <h3>RideEase Assistant</h3>

              <span>
                <span className="online-dot"></span>
                Online Support
              </span>
            </div>

          </div>

          <div className="chatbot-header-actions">

            <button
              onClick={handleClearChat}
              title="Clear Chat"
              aria-label="Clear chat"
            >
              <i className="fa-solid fa-trash"></i>
            </button>

            <button
              onClick={onClose}
              title="Close Chat"
              aria-label="Close chat"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>

          </div>

        </div>

        {/* Messages */}
        <div
          className="chatbot-messages"
          ref={messagesRef}
        >

          <div className="chatbot-date">
            Today
          </div>

          {messages.map((message, index) => (

            <div
              key={index}
              className={`message-row ${message.sender}`}
            >

              {message.sender === "bot" && (
                <div className="message-avatar">
                  <i className="fa-solid fa-headset"></i>
                </div>
              )}

              <div className={`message-bubble ${message.sender}`}>
                {message.text}
              </div>

            </div>

          ))}

          {/* Typing Indicator */}
          {isTyping && (

            <div className="message-row bot">

              <div className="message-avatar">
                <i className="fa-solid fa-headset"></i>
              </div>

              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>

            </div>

          )}

          {/* Quick Questions */}
          {messages.length === 1 && !isTyping && (

            <div className="quick-questions">

              <p>Quick Questions</p>

              {quickQuestions.map((question, index) => (

                <button
                  key={index}
                  onClick={() => handleSend(question)}
                >
                  {question}
                  <i className="fa-solid fa-arrow-right"></i>
                </button>

              ))}

            </div>

          )}

        </div>

        {/* Input Area */}
        <div
          className="chatbot-input-area"
        >

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
          >

            <input
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isTyping}
              ref={inputRef}
            />

            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
            >
              <i className="fa-solid fa-paper-plane"></i>
            </button>

          </form>

          <p className="chatbot-footer">
            Powered by <strong>RideEase</strong> Assistant
          </p>

        </div>

      </div>

    </div>
  );
}

export default Chatbot;
