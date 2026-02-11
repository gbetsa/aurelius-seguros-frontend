import styles from "./styles.module.css";
import { FaExclamationTriangle, FaTimes } from "react-icons/fa";
import { useContext, useState } from "react";
import { DataContext } from "../../context/dataContext";

function BtnSinistro() {
  const { contatos, loadingContatos } = useContext(DataContext);
  const [minimizado, setMinimizado] = useState(false);

  if (!contatos[0]?.whatsapp || loadingContatos) return null;

  const numeroFormatado = contatos[0].whatsapp.replace(/\D/g, "");
  const mensagem = "Olá! Vim pelo site e gostaria de acionar o sinistro, preciso de ajuda.";
  const url = `https://wa.me/${numeroFormatado}?text=${encodeURIComponent(mensagem)}`;

  return (
    <div className={`${styles.btnSinistro} ${minimizado ? styles.minimizado : ""}`}>
      {!minimizado ? (
        <>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.content}
            aria-label="Acionar Sinistro"
          >
            <FaExclamationTriangle className={styles.icon} />
            <div className={styles.textContainer}>
              <span className={styles.label}>Abra o seu Sinistro</span>
              <span className={styles.subtitle}>Clique aqui para atendimento</span>
            </div>
          </a>
          <button className={styles.closeBtn} onClick={() => setMinimizado(true)} aria-label="Fechar">
            <FaTimes />
          </button>
        </>
      ) : (
        <button className={styles.iconOnly} onClick={() => setMinimizado(false)} aria-label="Abrir Sinistro">
          <FaExclamationTriangle />
        </button>
      )}
    </div>
  );
}

export default BtnSinistro;
