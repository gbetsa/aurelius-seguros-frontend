import styles from "./styles.module.css";
import { useState } from "react";

import Banner from "./banner";

function TrabalheConoscoAdm() {
  const [activeSection, setActiveSection] = useState("Banner");

  const renderComponent = () => {
    switch (activeSection) {
      case "Banner":
        return <Banner />;
      default:
        return null;
    }
  };

  const items = [
    "Banner",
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

export default TrabalheConoscoAdm;
