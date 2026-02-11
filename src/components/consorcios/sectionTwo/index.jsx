import styles from "./styles.module.css";

import Container from "../../container";
import ButtonCta from "../../buttonCta";

import { useContext } from "react";
import { DataContext } from "../../../context/dataContext";

function SectionTwo() {
  const { data } = useContext(DataContext);

  return (
    <div className={styles.sectionTwo}>
      <Container>
        <div className={styles.cards}>
          {data.consorcios.map((item, index) => (
            <div className={styles.card} key={item.id}>
              <img src={`${import.meta.env.VITE_API_URL}${item.icon}`} alt={`Slide ${index + 1}`} />
              <div className={styles.text}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div>
                  <ButtonCta text="Saiba Mais" onClick={() => {
                    window.location.href = `/consorcios#${item.id}`
                  }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default SectionTwo;
