import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/signin.css"; // <-- scoped styles only for this page

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const { signIn, onboarding } = useAuth();
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    await signIn({ email, password: pwd });
    if (onboarding?.complete) nav("/app/dashboard", { replace: true });
    else nav("/onboarding/organization", { replace: true });
  };

  const canContinue = email.length > 3;

  return (
    <div className="sprig-auth">
      {/* Left: form */}
      <div className="sprig-auth__form">
        <div className="sprig-auth__header">
          <div className="sprig-logo">Collective Impact</div>
        </div>

        <h1 className="sprig-title">Create your free account</h1>

        <form className="sprig-form" onSubmit={submit}>
          <label className="sprig-label">Work email</label>
          <input
            type="email"
            className="sprig-input"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* Continue with Email */}
          <button
            type="submit"
            className={`sprig-btn sprig-btn--primary ${
              !canContinue ? "sprig-btn--disabled" : ""
            }`}
            disabled={!canContinue}
          >
            Continue with Email
          </button>

          <div className="sprig-sep">
            <span>or</span>
          </div>

          {/* Google button (placeholder for now) */}
          <button
            type="button"
            className="sprig-btn sprig-btn--google"
            onClick={() => alert("Google Sign-In wired later")}
          >
            <span className="sprig-g">G</span> Sign up with Google
          </button>

          <div className="sprig-alt">
            <Link to="/signup">Log in to an existing account</Link>
          </div>

          <p className="sprig-legal">
            By clicking "Continue with Email" you agree to the{" "}
            <a href="#" onClick={(e) => e.preventDefault()}>
              Terms of Service
            </a>{" "}
            and acknowledge the{" "}
            <a href="#" onClick={(e) => e.preventDefault()}>
              Privacy Notice
            </a>
            .
          </p>
        </form>
      </div>

      {/* Right: illustration */}
      <div className="sprig-auth__art">
        <svg
          className="sprig-bulb"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="y" x1="0" x2="1">
              <stop offset="0" stopColor="#ffe673" />
              <stop offset="1" stopColor="#ffc71f" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="80" r="60" fill="url(#y)" />
          <rect x="85" y="135" width="30" height="22" rx="3" fill="#3b82f6" />
          <path d="M90 157h20" stroke="#1f2937" strokeWidth="3" />
          <path
            d="M100 30c15 10 20 20 0 35"
            stroke="#f59e0b"
            strokeWidth="4"
            fill="none"
          />
          <path
            d="M80 45c10 6 14 13 0 23"
            stroke="#f59e0b"
            strokeWidth="4"
            fill="none"
          />
          <path
            d="M120 45c10 6 14 13 0 23"
            stroke="#f59e0b"
            strokeWidth="4"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
}