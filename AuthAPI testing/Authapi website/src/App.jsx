import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navigate } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import Home from "./components/Home";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const isLoggedIn = localStorage.getItem("isLoggedIn") == "true";

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element= {<Login />}
          />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={
          <ProtectedRoute>
            <Home/>
            </ProtectedRoute>

            } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
