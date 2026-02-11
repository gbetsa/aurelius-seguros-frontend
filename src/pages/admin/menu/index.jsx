import styles from "./styles.module.css";
import Logo from "../../../assets/logo-colorido.png";

import { auth } from "../../../firebase";

import Message from "../../../assets/message.svg";
import Curriculum from "../../../assets/curriculum.svg";

function Menu({ onSelect, currentPage, cotacoes, curriculums, role }) {
  const items =
    role === "admin"
      ? [
          "Home",
          "Seguros",
          "Consorcios",
          "Blog",
          "Trabalhe Conosco",
          "Quem Somos",
          "FAQ",
          "Seguradoras",
        ]
      : ["Blog"];

  const logout = () => {
    auth.signOut();
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.logo}>
          <img src={Logo} alt="Logo" />
        </div>
        {role === "admin" && (
          <div className={styles.menssage}>
            <div className={styles.iconMessage}>
              <img
                src={Message}
                alt="Message"
                onClick={() => onSelect("Mensagens")}
                className={
                  currentPage === "Mensagens" ? styles.selectedIcon : ""
                }
              />
              {cotacoes.filter((c) => c.aberto === false).length > 0 && (
                <div className={styles.badge}>
                  {cotacoes.filter((c) => c.aberto === false).length}
                </div>
              )}
            </div>

            <div className={styles.iconMessage}>
              <img
                src={Curriculum}
                alt="Curriculum"
                onClick={() => onSelect("Curriculum")}
                className={
                  currentPage === "Curriculum" ? styles.selectedIcon : ""
                }
              />
              {curriculums.filter((c) => c.aberto === false).length > 0 && (
                <div className={styles.badge}>
                  {curriculums.filter((c) => c.aberto === false).length}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <div className={styles.menu}>
        <h2>Editar Páginas</h2>
        <ul>
          {items.map((item) => (
            <li
              key={item}
              className={item === currentPage ? styles.active : ""}
              onClick={() => onSelect(item)}
            >
              {item}
            </li>
          ))}
        </ul>
        {/* Só mostra Configurações (Contatos) para admin */}
        {role === "admin" && (
          <>
            <h2>Configurações</h2>
            <ul>
              <li
                onClick={() => onSelect("Contatos")}
                className={currentPage === "Contatos" ? styles.active : ""}
              >
                Contatos
              </li>
            </ul>
          </>
        )}
        <div>
          <button className={styles.buttonLogout} onClick={logout}>
            Sair
          </button>
        </div>
      </div>
    </div>
  );
}

export default Menu;
