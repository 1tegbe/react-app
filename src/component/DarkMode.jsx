import { FaToggleOn, FaToggleOff } from "react-icons/fa";
import { useState, useEffect } from "react";

const DarkMode = () => {
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
      return (
        typeof window !== "undefined" &&
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
      );
    } catch (e) {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <button
      aria-label="Toggle dark mode"
      onClick={() => setDark((s) => !s)}
      className="ml-3 text-white text-4xl focus:outline-none"
    >
      {dark ? <FaToggleOff size={22} /> : <FaToggleOn size={22} />}
    </button>
  );
};

export default DarkMode;
