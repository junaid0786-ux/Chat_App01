import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const themes = [
  "light",
  "dark",
  "black",
  "claude",
  "corporate",
  "ghibli",
  "gourmet",
  "luxury",
  "mintlify",
  "pastel",
  "perplexity",
  "shadcn",
  "slack",
  "soft",
  "spotify",
  "valorant",
  "vscode",
];

const Navbar = () => {
  const [theme, setTheme] = useState("light");
  const navigate = useNavigate();

  const handleThemeChange = (e) => {
    const selectedTheme = e.target.value;
    setTheme(selectedTheme);
    localStorage.setItem("theme", selectedTheme);
    document.documentElement.setAttribute("data-theme", selectedTheme);
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  return (
    <>
      {/* Added 'fixed top-0 w-full z-50' to make it stick to the top */}
      <div className="fixed top-0 w-full z-50 text-secondary p-5 bg-primary flex justify-between items-center shadow-lg transition-colors duration-300">
        <Link to="/" className="text-3xl font-bold tracking-tight hover:scale-105 transition-transform duration-300 cursor-pointer">
          Chat App
        </Link>

        <ul className="flex text-lg font-medium">
          <li className="ml-10 cursor-pointer hover:text-white hover:scale-110 transition-all duration-300">
            <Link to="/">Home</Link>
          </li>
          <li className="ml-10 cursor-pointer hover:text-white hover:scale-110 transition-all duration-300">
            <Link to="/about">About</Link>
          </li>
          <li className="ml-10 cursor-pointer hover:text-white hover:scale-110 transition-all duration-300">
            <Link to="/contact">Contact</Link>
          </li>
        </ul>

        <div className="flex gap-10 items-center">
          <select
            name="theme"
            id="theme"
            className="select w-fit bg-primary-content text-primary border-none outline-none focus:ring-2 focus:ring-secondary transition-all duration-300 cursor-pointer hover:bg-opacity-90"
            value={theme}
            onChange={handleThemeChange}
          >
            {themes.map((t) => (
              <option key={t} value={t}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </option>
            ))}
          </select>

          <div className="flex gap-4">
            <button 
              onClick={() => navigate("/login")} 
              className="btn btn-secondary"
            >
              Login
            </button>
            <button 
              onClick={() => navigate("/register")} 
              className="btn btn-secondary"
            >
              Register
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;