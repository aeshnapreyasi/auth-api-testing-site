import React, { useState } from 'react';
import axios  from 'axios';
import { useNavigate } from 'react-router-dom';
import './Register.css';

function Register() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        try{
            const response = await axios.post("http://localhost:8000/api/register.php",{
            username,
            email,
            password
        },
      );

        if(response.data.success) {
            alert("Registration successful! Redirecting to home...");
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("username", response.data.username);
            navigate("/home");
            
        } else if(response.data.message === "User already exists"){
            alert("Username already exists! Please login instead.");
            navigate("/login");

        } else{
            alert("Registration failed. Please try again, ");
        }
    } catch (error){
        console.error("Registration error", error);
        alert("An error occurred during registration. Please try again later.");
    }
};

return (
  <div className="register-page">
    <div className="register-bg"> 
      <div className="d-flex flex-column justify-content-center align-items-center vh-100">
    
        <h2 className="register-heading text-white mb-4">Register</h2>
        <h5 className='register-heading text-white mb-4'>!! Welcome to AuthAPI !!</h5>

        {/* Glass card */}
        <div className="glass-card p-4">
          <form onSubmit={handleRegister} className="w-100">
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
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              className="form-control mb-3"
              type="password"
              placeholder="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {/* center the button */}
            <div className="d-flex justify-content-center mt-2">
              <button type="submit" className="btn btn-primary px-4">
                Register
              </button>
            </div>
          </form>

          <p className="mt-3 mb-0 text-center text-white-50 small">
            Already have an account?{" "}
            <span
              style={{ color: "#cce6ff", textDecoration: "underline", cursor: "pointer" }}
              onClick={() => navigate("/login")}
            >
              Login Here!!
            </span>
          </p>
        </div>
      </div>
    </div>
  </div>
);
}

export default Register; 