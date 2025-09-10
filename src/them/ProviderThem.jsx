import React, {  useEffect, useState } from "react";
import { ThemeContext } from "./ThemContext";


const ProviderThem = ({ children }) => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.querySelector("html").setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext value={{ theme, toggleTheme }}>
      {children}

    </ThemeContext>
   
  );
};

export default ProviderThem;
