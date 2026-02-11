import styles from "./styles.module.css";
import { useContext } from "react";
import { DataContext } from "../../context/dataContext";

import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
} from "react-icons/fa";

function BtnSocial() {
  const { contatos, loadingContatos } = useContext(DataContext);

  if (!contatos[0]?.whatsapp || loadingContatos) return null;

  const numeroFormatado = contatos[0].whatsapp.replace(/\D/g, "");
  const mensagem = "Olá! Vim pelo site e gostaria de fazer uma cotação.";
  const whatsappUrl = `https://wa.me/${numeroFormatado}?text=${encodeURIComponent(
    mensagem
  )}`;
  const instagramUrl = contatos[0].instagram;
  const facebookUrl = contatos[0].facebook;

  return (
    <div className={styles.socialContainer}>
      <a
        href={contatos[0].youtube}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Youtube"
      >
        <FaYoutube className={`${styles.icon} ${styles.youtube}`} />
      </a>
      <a
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
      >
        <FaInstagram className={`${styles.icon} ${styles.instagram}`} />
      </a>
      <a
        href={facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
      >
        <FaFacebookF className={`${styles.icon} ${styles.facebook}`} />
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
      >
        <FaWhatsapp className={`${styles.icon} ${styles.whatsapp}`} />
      </a>
    </div>
  );
}

export default BtnSocial;
