import styles from "./styles.module.css";
import { useState } from "react";

import Banner from "./banner";
import Artigos from "./artigos";

function BlogAdm({ role }) {
  // Se não for admin, já deixa ativo "Artigos" e não deixa mudar
  const [activeSection, setActiveSection] = useState(
    role === "admin" ? "Banner" : "Artigos"
  );

  // Define os itens conforme a role
  const items = role === "admin" ? ["Banner", "Artigos"] : ["Artigos"];

  const renderComponent = () => {
    switch (activeSection) {
      case "Banner":
        return <Banner />;
      case "Artigos":
        return <Artigos />;
      default:
        return null;
    }
  };

  return (
    <div className={styles.container}>
      {/* Botões de seleção em cima */}
      <div className={styles.menu}>
        {items.map((item) => (
          <p
            key={item}
            className={activeSection === item ? styles.active : styles.inactive}
            // Se não for admin, evita mudar o activeSection
            onClick={() => role === "admin" && setActiveSection(item)}
            style={{ cursor: role === "admin" ? "pointer" : "default" }}
          >
            {item}
          </p>
        ))}
      </div>

      {/* Componente dinâmico embaixo */}
      <div className={styles.sectionContent}>{renderComponent()}</div>
    </div>
  );
}

export default BlogAdm;
