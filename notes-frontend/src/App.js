import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Notes from "./components/Notes";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("login");
  const [darkMode, setDarkMode] = useState(false);

  // AUTO LOGIN
  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // LOAD THEME
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.body.classList.add("dark");
    }
  }, []);

  // THEME TOGGLE
  const toggleTheme = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);

    if (newMode) {
      document.body.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setPage("login");
    document.body.classList.remove("dark");
  };

  return (
    <div>
      <button className="theme-btn" onClick={toggleTheme}>
        {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
      </button>

      {!user ? (
        <>
          {page === "login" && (
            <Login setUser={setUser} setPage={setPage} />
          )}

          {page === "register" && (
            <Register setPage={setPage} />
          )}
        </>
      ) : (
        <Notes
          user={user}
          darkMode={darkMode}
          logout={logout}
        />
      )}
    </div>
  );
}

export default App;