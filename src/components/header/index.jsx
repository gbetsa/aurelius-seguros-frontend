import styles from "./styles.module.css";
import LogoColorido from "../../assets/logo-colorido.png";
import LogoNeutra from "../../assets/logo-neutra.png";
import ButtonCta from "../buttonCta";

import { useState, useEffect, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { DataContext } from "../../context/dataContext";
import { useModal } from "../../context/modalContext";

function Header() {
  const { data } = useContext(DataContext);
  const { openModal } = useModal();

  const [isAtTop, setIsAtTop] = useState(true);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1024);
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.pageYOffset === 0);
      setMenuOpen(false);
    };

    const handleResize = () => {
      setIsDesktop(window.innerWidth > 1024);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    handleScroll(); // força verificação no primeiro render
    handleResize(); // idem

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // fecha o menu ao clicar em um item
  const handleLinkClick = () => setMenuOpen(false);

  const getBarClass = (index) => {
    const baseClass = isAtTop && isHome ? styles.bar : styles.barNoIsAtTop;
    const activeClass =
      index === 1
        ? styles.bar1Active
        : index === 2
        ? styles.bar2Active
        : styles.bar3Active;

    return `${baseClass} ${menuOpen ? activeClass : ""}`.trim();
  };

  const navigate = useNavigate();

  return (
    <header
      className={`${styles.header} ${
        isHome && isAtTop ? styles.transparentHeader : ""
      }`}
    >
      <img
        src={isAtTop && isHome ? LogoNeutra : LogoColorido}
        alt="Logo Aurelius Corretora de Seguros"
        onClick={() => navigate("/")}
      />

      {isDesktop && (
        <nav className={styles.menu}>
          <Link to="/" className={location.pathname === "/" ? styles.active : ""}>Home</Link>

          <div
            className={styles.seguros}
            onMouseEnter={() => setIsAtTop(false)}
            onMouseLeave={() =>
              window.pageYOffset === 0 && isHome
                ? setIsAtTop(true)
                : setIsAtTop(false)
            }
          >
            <Link className={styles.linkSeguros + " " + (location.pathname === "/seguros" ? styles.active : "")} to="/seguros" >
              Planos de Seguros
            </Link>
            <div className={styles.subMenu}>
              {data.seguros.map((seguro) => (
                <Link
                  to={{
                    pathname: "/seguros",
                    hash: `#${seguro.id}`,
                  }}
                  key={seguro.id}
                >
                  {seguro.title}
                </Link>
              ))}
            </div>
          </div>

          <div
            className={styles.consorcios}
            onMouseEnter={() => setIsAtTop(false)}
            onMouseLeave={() =>
              window.pageYOffset === 0 && isHome
                ? setIsAtTop(true)
                : setIsAtTop(false)
            }
          >
            <Link className={styles.linkConsorcios + " " + (location.pathname === "/consorcios" ? styles.active : "")} to="/consorcios">
              Consórcios
            </Link>
            <div className={styles.subMenu}>
              {data.consorcios.map((consorcio) => (
                <Link to={{
                    pathname: "/consorcios",
                    hash: `#${consorcio.id}`,
                  }}
                  key={consorcio.id}>
                  {consorcio.title}
                </Link>
              ))}
            </div>
          </div>

          <Link to="/blog" className={location.pathname === "/blog" ? styles.active : ""}>Blog</Link>
          <Link to="/trabalhe-conosco" className={location.pathname === "/trabalhe-conosco" ? styles.active : ""}>Trabalhe Conosco</Link>
          <Link to="/quem-somos" className={location.pathname === "/quem-somos" ? styles.active : ""}>Quem Somos</Link>
          <Link to="/faq" className={location.pathname === "/faq" ? styles.active : ""}>FAQ</Link>
          <Link to="/seguradoras" className={location.pathname === "/seguradoras" ? styles.active : ""}>Seguradoras</Link>
          <div className={styles.buttonCta}>
            <ButtonCta text="Solicite Uma Cotação Agora Mesmo!" onClick={() => openModal()}/>
          </div>
        </nav>
      )}

      {!isDesktop && (
        <>
          {/* Botão Hambúrguer */}
          <button
            className={styles.hamburger}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen((prev) => !prev);
              setIsAtTop(false);
            }}
          >
            <span className={getBarClass(1)} />
            <span className={getBarClass(2)} />
            <span className={getBarClass(3)} />
          </button>

          {/* Menu Mobile */}
          <nav
            className={`${styles.menuMobile} ${
              menuOpen ? styles.open : styles.closed
            }`}
          >
            <Link onClick={handleLinkClick}>Home</Link>
            <Link onClick={handleLinkClick} to="/seguros">
              Plano de Seguro
            </Link>
           <Link onClick={handleLinkClick} to="/consorcios">Consórcios</Link>
            <Link onClick={handleLinkClick} to="/blog">blog</Link>
            <Link onClick={handleLinkClick} to="/trabalhe-conosco">Trabalhe Conosco</Link>
            <Link onClick={handleLinkClick} to="/quem-somos">Quem Somos</Link>
            <Link onClick={handleLinkClick} to="/faq">FAQ</Link>
            <Link onClick={handleLinkClick} to="/seguradoras">Seguradoras</Link>
            <ButtonCta style={{ marginBottom: "20px" }} text="Solicite Uma Cotação Agora Mesmo!" onClick={openModal}  />
          </nav>
        </>
      )}
    </header>
  );
}

export default Header;
