import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const useScrollToSection = (id) => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === `#${id}`) {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location, id]);
};
