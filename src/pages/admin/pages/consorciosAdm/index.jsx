import styles from "./styles.module.css";
import { useState } from "react";

import Banner from "./banner";
import ConsorciosEdit from "./consorciosEdit";
import FaqConsorcios from "./faqConsorcios";
import Informacoes from "./informacoes";

function SegurosAdm() {
  const [activeSection, setActiveSection] = useState("Banner");

  const renderComponent = () => {
    switch (activeSection) {
      case "Banner":
        return <Banner />;
      case "Consorcios":
        return <ConsorciosEdit />;
      case "Informações":
        return <Informacoes />;
      case "Faq":
        return <FaqConsorcios />;
      default:
        return null;
    }
  };

  const items = [
    "Banner",
    "Consorcios",
    "Informações",
    "Faq",
  ];

  return (
    <div className={styles.container}>
      {/* Botões de seleção em cima */}
      <div className={styles.menu}>
        {items.map((item) => (
          <p
            key={item}
            className={
              activeSection === item ? styles.active : styles.inactive
            }
            onClick={() => setActiveSection(item)}
          >
            {item}
          </p>
        ))}
      </div>

      {/* Componente dinâmico embaixo */}
      <div className={styles.sectionContent}>
        {renderComponent()}
      </div>
    </div>
  );
}

export default SegurosAdm;
