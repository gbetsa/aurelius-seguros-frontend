import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant", // pode usar "smooth" se quiser animação
    });
  }, [pathname]);

  return null;
}

export default ScrollToTop;
