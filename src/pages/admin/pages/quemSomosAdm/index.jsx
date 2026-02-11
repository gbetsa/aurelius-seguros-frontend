import styles from "./styles.module.css";
import { useState } from "react";

import Banner from "./banner";
import SectionOne from "./sectionOne";
import SectionTwo from "./sectionTwo";
import SectionThree from "./sectionThree";

function QuemSomosAdm() {
  const [activeSection, setActiveSection] = useState("Banner");

  const renderComponent = () => {
    switch (activeSection) {
      case "Banner":
        return <Banner />;
      case "Sessão 1":
        return <SectionOne />;
        case "Sessão 2":
        return <SectionTwo />;
        case "Sessão 3":
        return <SectionThree />;
      default:
        return null;
    }
  };

  const items = [
    "Banner",
    "Sessão 1",
    "Sessão 2",
    "Sessão 3",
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

export default QuemSomosAdm;
