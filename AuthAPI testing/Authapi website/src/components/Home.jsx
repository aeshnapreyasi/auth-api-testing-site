import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");
    navigate("/login");
  };

  const handlePasswordless = () => {
   const username = localStorage.getItem("username");
  if (!username) {
    alert("No username found. Please login first.");
    return;
  }

  // link from platform
  const platformUrl = window.location.hostname;

  //  Redirect user dynamically
 const redirectUrl = `http://project-auth-api.duckdns.org:9080/registration-screen?username=${encodeURIComponent(
  username
)}&platformUrl=${encodeURIComponent(platformUrl)}`;

window.open(redirectUrl, "_blank");

  };

  return (
    <div className="home-page">
      <div className="home-bg">
      

        <div className="top-buttons d-flex justify-content-end align-items-center p-3">
          <button className="btn btn-secondary me-2" onClick={handlePasswordless}>
            Enable Password-less Login
          </button>
          <button className="btn btn-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>


        <div className="d-flex flex-column justify-content-center align-items-center vh-100">
          <h1 className="welcome-text">Welcome to AuthAPI</h1>
          {username && <h3 className="text-light mt-3">Hello, {username} 👋</h3>}

        </div>
      </div>
    </div>
  );
}

export default Home;
