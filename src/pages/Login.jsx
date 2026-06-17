import React from "react";
import { Link, useNavigate } from "react-router-dom";
import roamlyLogo from "../assets/roamm.png";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/preferences");
  };

  const placeholderStyle = `
    input::placeholder {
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
          position: "sticky",
          top: 0,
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
  <span
    style={{
      color: "#60a5fa",
      textDecoration: "underline",
      fontWeight: "700",
      fontSize: "16px",
    }}
  >
    Login
  </span>

  <span
    style={{
      color: "#ffffff",
      fontWeight: "500",
      fontSize: "16px",
    }}
  >
    /
  </span>

  <Link
    to="/signup"
    style={{
      color: "#ffffff",
      textDecoration: "underline",
      fontWeight: "600",
      fontSize: "16px",
    }}
  >
    Sign Up
  </Link>
</div>
      </nav>

      {/* Login Section */}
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
            width: "420px",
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
              marginBottom: "10px",
              color: "#ffffff",
            }}
          >
            Welcome Back
          </h2>

          <p
            style={{
              textAlign: "center",
              color: "rgba(255,255,255,0.85)",
              marginBottom: "30px",
            }}
          >
            Login to continue
          </p>

          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: "18px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  color: "#ffffff",
                  fontWeight: "500",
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

            <div style={{ marginBottom: "10px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  color: "#ffffff",
                  fontWeight: "500",
                }}
              >
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                required
                style={styles.input}
              />
            </div>

            <div
              style={{
                textAlign: "right",
                marginBottom: "25px",
              }}
            >
              <a
                href="#"
                style={{
                  textDecoration: "none",
                  color: "#93c5fd",
                  fontSize: "14px",
                }}
              >
                Forgot Password?
              </a>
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
              Login
            </button>
          </form>

          <p
            style={{
              textAlign: "center",
              marginTop: "25px",
              color: "#ffffff",
            }}
          >
            Don't have an account?{" "}
            <Link
              to="/signup"
              style={{
                color: "#60a5fa",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              Sign Up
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

export default Login;