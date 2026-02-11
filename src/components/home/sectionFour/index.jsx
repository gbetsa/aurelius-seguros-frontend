import Container from "../../container";
import styles from "./styles.module.css";

import { useContext } from "react";
import { DataContext } from "../../../context/dataContext";

function SectionFour() {
  const { data } = useContext(DataContext);
  
  return (
    <Container>
      <div className={styles.sectionFour}>
        <h2>
          Por que escolher a <span>nossa</span> corretora?
        </h2>
        <div className={styles.cards}>


          {data.home.homeSectionFour.map((card, index) => (
            <div className={styles.card + " " + styles["card" + index]} key={index}>
              <div className={styles.img}>
                <img src={`${import.meta.env.VITE_API_URL}${card.image}`} alt={card.title} />
              </div>
              <div className={styles.text}>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </Container>
  );
}

export default SectionFour;
