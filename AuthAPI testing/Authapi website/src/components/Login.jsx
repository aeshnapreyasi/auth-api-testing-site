import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isDisabled, setIsDisabled] = useState(false); 
  const navigate = useNavigate();

  // ---- Normal Login ----
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:8000/api/login.php", {
        username,
        password,
      });

      if (response.data.success) {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("username", response.data.username);
        alert("Login successful!");
        navigate("/home");
      } else {
        alert(response.data.message || "Invalid credentials.");
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Something went wrong. Try again.");
    }
  };

  // ---- Password-less Login ----
  const handlePasswordlessLogin = async () => {
    if (isDisabled) {
      alert("Please wait before trying again.");
      return;
    }

    if (!username) {
      alert("Please enter your username first.");
      return;
    }

    const platformUrl = window.location.hostname;
    console.log("Sending data:", { username, platformUrl });

    // disable the button immediately
    setIsDisabled(true);

    // timer promise for 110 seconds (1 min 50 sec)
    const timeoutPromise = new Promise((resolve) =>
      setTimeout(() => resolve("timeout"), 70000)
    );

    try {
      // main API call
      const fetchPromise = fetch("http://project-auth-api.duckdns.org:9080/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, platformUrl }),
      });

      // wait whichever finishes first
      const winner = await Promise.race([fetchPromise, timeoutPromise]);

      if (winner === "timeout") {
        alert("You can now try again (after 1 minute 10 seconds).");
      } else {
        // response from API
        if (!winner.ok) {
          throw new Error(`Server error: ${winner.status}`);
        }

        const data = await winner.text();
        console.log("Response from API:", data);

        if (data.toLowerCase().includes("approved")) {
          alert("Password-less login successful!");
          localStorage.setItem("isLoggedIn", "true");
          localStorage.setItem("username", username);
          navigate("/home");
        } else {
          alert(data || "Password-less login failed!");
        }
      }
    } catch (error) {
      alert("Error: " + error.message);
      console.error("Passwordless login error:", error);
    } finally {
      // always enable the button again (after completion or timeout)
      setIsDisabled(false);
    }
  };



  return (
    <div className="login-bg">
      <div className="d-flex flex-column justify-content-center align-items-center vh-100">
        <h2 className="login-heading text-white mb-4">Login</h2>

        <div className="glass-card p-4">
          <form onSubmit={handleLogin} className="w-100">
            <input
              className="form-control mb-3"
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <input
              className="form-control mb-3"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="d-flex justify-content-center mt-2">
              <button type="submit" className="btn btn-primary me-2">
                Login
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handlePasswordlessLogin}
              >
                Password-less Login
              </button>
            </div>
          </form>

          <p className="mt-3 mb-0 text-center text-white-50 small">
            Don’t have an account?{" "}
            <span
              style={{
                color: "#cce6ff",
                textDecoration: "underline",
                cursor: "pointer",
              }}
              onClick={() => navigate("/register")}
            >
              Register here
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
