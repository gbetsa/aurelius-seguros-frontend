import styles from "./styles.module.css";

import Container from "../../container";

import { useContext } from "react";
import { DataContext } from "../../../context/dataContext";

function SectionTwo() {
  const { data } = useContext(DataContext);
  return (
    <div className={styles.sectionTwo}>
      <Container>
        <div className={styles.container}>
          <h4>{data.quemSomos.quemSomosSectionTwo.title}</h4>
          <div className={styles.cards}>
            {data.quemSomos.quemSomosSectionTwo.cards.map((item, index) => (
              <div className={styles.card} key={item.id}>
                <img src={`${import.meta.env.VITE_API_URL}${item.icon}`} alt={`Slide ${index + 1}`} />
                <div className={styles.text}>
                  <h3>{item.title}</h3>
                  {item.description.includes("\n") ? (
                    item.description
                      .split("\n")
                      .map((line, i) => <p key={i}>{line}</p>)
                  ) : (
                    <p>{item.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

export default SectionTwo;
