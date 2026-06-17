import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import roamlyLogo from "../assets/roamm.png";


function Signup() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecialChar = /[@$!%*?&]/.test(password);

  const isPasswordValid =
    hasUpperCase &&
    hasLowerCase &&
    hasNumber &&
    hasSpecialChar &&
    password.length >= 8;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isPasswordValid) return;

    if (password !== confirmPassword) return;

    navigate("/login");
  };

  const placeholderStyle = `
    input::placeholder{
      color: rgba(255,255,255,0.7);
    }
  `;

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('https://images3.alphacoders.com/866/thumb-1920-86669.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      <style>{placeholderStyle}</style>

      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "18px 50px",
          background: "rgba(255,255,255,0.12)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(255,255,255,0.2)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
         <img
  src={roamlyLogo}
  alt="Roamly Logo"
  style={{
    width: "50px",
    height: "50px",
    objectFit: "contain",
  }}
/>

          <h1
            style={{
              margin: 0,
              color: "#ffffff",
              fontSize: "32px",
              fontWeight: "700",
            }}
          >
            Roamly
          </h1>
        </div>

<div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "10px",
  }}
>
  <Link
    to="/login"
    style={{
      color: "#ffffff",
      textDecoration: "underline",
      fontWeight: "600",
      fontSize: "16px",
    }}
  >
    Login
  </Link>

  <span
    style={{
      color: "#ffffff",
      fontWeight: "500",
      fontSize: "16px",
    }}
  >
    /
  </span>

  <span
    style={{
      color: "#60a5fa",
      textDecoration: "underline",
      fontWeight: "700",
      fontSize: "16px",
    }}
  >
    Sign Up
  </span>
</div>
      </nav>

      {/* Signup Card */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "calc(100vh - 82px)",
          padding: "20px",
        }}
      >
        <div
          style={{
            width: "480px",
            background: "rgba(255,255,255,0.15)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            padding: "40px",
            borderRadius: "24px",
            border: "1px solid rgba(255,255,255,0.2)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              color: "#ffffff",
              marginBottom: "10px",
            }}
          >
            Create Account
          </h2>

          <p
            style={{
              textAlign: "center",
              color: "rgba(255,255,255,0.85)",
              marginBottom: "30px",
            }}
          >
            Join Roamly and start planning smarter trips
          </p>

          <form onSubmit={handleSubmit}>
            {/* Full Name */}
            <div style={{ marginBottom: "18px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "500",
                  color: "#fff",
                }}
              >
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                required
                style={styles.input}
              />
            </div>

            {/* Email */}
            <div style={{ marginBottom: "18px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "500",
                  color: "#fff",
                }}
              >
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                required
                style={styles.input}
              />
            </div>

            {/* Password */}
            <div style={{ marginBottom: "18px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "500",
                  color: "#fff",
                }}
              >
                Password
              </label>

              <input
                type="password"
                placeholder="Create password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={styles.input}
              />

              {password && (
                <div
                  style={{
                    marginTop: "12px",
                    fontSize: "13px",
                    lineHeight: "1.8",
                  }}
                >
                  <div style={{ color: hasUpperCase ? "#4ade80" : "#f87171" }}>
                    {hasUpperCase ? "✓" : "✗"} Uppercase Letter
                  </div>

                  <div style={{ color: hasLowerCase ? "#4ade80" : "#f87171" }}>
                    {hasLowerCase ? "✓" : "✗"} Lowercase Letter
                  </div>

                  <div style={{ color: hasNumber ? "#4ade80" : "#f87171" }}>
                    {hasNumber ? "✓" : "✗"} Number
                  </div>

                  <div
                    style={{
                      color: hasSpecialChar ? "#4ade80" : "#f87171",
                    }}
                  >
                    {hasSpecialChar ? "✓" : "✗"} Special Character
                  </div>

                  <div
                    style={{
                      color:
                        password.length >= 8 ? "#4ade80" : "#f87171",
                    }}
                  >
                    {password.length >= 8 ? "✓" : "✗"} Minimum 8 Characters
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "500",
                  color: "#fff",
                }}
              >
                Confirm Password
              </label>

              <input
                type="password"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                style={styles.input}
              />

              {confirmPassword && password !== confirmPassword && (
                <p
                  style={{
                    color: "#f87171",
                    marginTop: "8px",
                    fontSize: "13px",
                  }}
                >
                  Passwords do not match
                </p>
              )}

              {confirmPassword && password === confirmPassword && (
                <p
                  style={{
                    color: "#4ade80",
                    marginTop: "8px",
                    fontSize: "13px",
                  }}
                >
                  ✓ Passwords match
                </p>
              )}
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "14px",
                background: "#2563eb",
                color: "#fff",
                border: "none",
                borderRadius: "12px",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "600",
              }}
            >
              Create Account
            </button>
          </form>

          <p
            style={{
              textAlign: "center",
              marginTop: "25px",
              color: "#fff",
            }}
          >
            Already have an account?{" "}
            <Link
              to="/login"
              style={{
                color: "#60a5fa",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  input: {
    width: "100%",
    padding: "14px",
    border: "1px solid rgba(255,255,255,0.25)",
    borderRadius: "12px",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
    background: "rgba(255,255,255,0.12)",
    color: "#fff",
    backdropFilter: "blur(10px)",
  },
};

export default Signup;