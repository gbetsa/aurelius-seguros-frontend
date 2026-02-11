import styles from "./styles.module.css";
import { useState } from "react";

import SessaoPrincipal from "./sessaoPrincipal";
import Banner1 from "./banner1";
import Cards from "./cards";
import Banner2 from "./banner2";
import Depoimentos from "./depoimentos";

function HomeAdm() {
  const [activeSection, setActiveSection] = useState("Sessão Principal");

  const renderComponent = () => {
    switch (activeSection) {
      case "Sessão Principal":
        return <SessaoPrincipal />;
      case "Banner 1":
        return <Banner1 />;
      case "Cards":
        return <Cards />;
      case "Banner 2":
        return <Banner2 />;
      case "Depoimentos":
        return <Depoimentos />;
      default:
        return null;
    }
  };

  const items = [
    "Sessão Principal",
    "Banner 1",
    "Cards",
    "Banner 2",
    "Depoimentos",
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

export default HomeAdm;
