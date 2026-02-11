import styles from "./styles.module.css";

import LogoNeutra from "../../assets/logo-neutra.png";
import { Link } from "react-router-dom";

import { useContext } from "react";
import { DataContext } from "../../context/dataContext";

import SeloSsl from "../../assets/selo-ssl.svg";
import SeloGoogle from "../../assets/selo-google.svg";

import {
  FaInstagram,
  FaFacebook,
  FaEnvelope,
  FaWhatsapp,
  FaPhone,
  FaYoutube,
} from "react-icons/fa";

function Footer() {
  const { contatos, loadingContatos } = useContext(DataContext);
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.logo}>
          <img src={LogoNeutra} alt="Logo Aurelius Corretora de Seguros" />
          <p>
            Atendimento humanizado e soluções em seguros para sua vida, seu
            patrimônio e sua tranquilidade. Registrado na SUSEP. Corretora
            autorizada.
          </p>
        </div>

        <div className={styles.contact}>
          <h3>Contatos</h3>
          {loadingContatos ? (
            "Carregando..."
          ) : (
            <>
              <p>{contatos[0].location}</p>

              <a
                className={styles.phone}
                href={`tel:${contatos[0].tel.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaPhone size={24} style={{ marginRight: "8px" }} />
                {contatos[0].tel}
              </a>
              <a
                className={styles.whatsapp}
                href={`https://wa.me/${contatos[0].whatsapp.replace(
                  /\D/g,
                  ""
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp size={24} style={{ marginRight: "8px" }} />
                {contatos[0].whatsapp}
              </a>

              <div className={styles.socialIcons}>
                <a
                  href={`mailto:${contatos[0].email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaEnvelope size={28} style={{ marginRight: "8px" }} />
                </a>

                <a
                  href={contatos[0].facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaFacebook size={28} style={{ marginRight: "8px" }} />
                </a>

                <a
                  href={contatos[0].instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaInstagram size={28} style={{ marginRight: "8px" }} />
                </a>

                <a
                  href={contatos[0].youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaYoutube size={28} style={{ marginRight: "8px" }} />
                </a>
              </div>
            </>
          )}
        </div>

        <div className={styles.links}>
          <h3>Links Uteis</h3>
          <Link to={"/seguros"}>Planos de Seguros</Link>
          <Link to={"/consorcios"}>Consórcios</Link>
          <Link to={"/blog"}>Blog</Link>
          <Link to={"/trabalhe-conosco"}>Trabalhe Conosco</Link>
          <Link to={"/quem-somos"}>Quem somos</Link>
          <Link to={"/faq"}>FAQ</Link>
          <Link to={"/seguradoras"}>Seguradoras</Link>
        </div>
      </div>
      <div className={styles.line}></div>
      <div className={styles.copyright}>
        <p>
          © 2025 AURELIUS CORRETORA DE SEGUROS. Todos os direitos reservados.
        </p>
      </div>
      <p className={styles.facilita}>
        Desenvolvido por:{" "}
        <a href="https://facilitaweb.com" target="_blank" rel="noreferrer">
          Facilita Web
        </a>
      </p>
      <div className={styles.selos}>
        <img src={SeloSsl} alt="Selo SSL" />
        <img src={SeloGoogle} alt="Selo Google" />
      </div>
    </footer>
  );
}

export default Footer;
