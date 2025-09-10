import React, { useContext } from "react";
// import { ThemeContext } from "./ThemeProvider";
import { BsSun, BsMoonStars } from "react-icons/bs";
import { ThemeContext } from "./them/ThemContext";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme} className="btn w-20">
      {theme === "light" ? (
        <BsMoonStars className="text-xl" />
      ) : (
        <BsSun className="text-xl text-yellow-400" />
      )}
    </button>
  );
};

export default ThemeToggle;
