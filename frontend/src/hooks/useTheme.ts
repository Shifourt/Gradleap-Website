import { useEffect, useState } from "react";
import { storage } from "../utils/storage";

type Theme = "light" | "dark";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    return (storage.getTheme() as Theme) || "light";
  });

  useEffect(() => {
    const html = document.documentElement;

    if (theme === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }

    storage.setTheme(theme);
  }, [theme]);

  return { theme, setTheme };
}
