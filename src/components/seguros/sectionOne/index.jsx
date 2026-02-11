import styles from "./styles.module.css";

import Container from "../../container";

import { useContext } from "react";
import { DataContext } from "../../../context/dataContext";

function SectionOne() {
  const { data } = useContext(DataContext);

  return (
    <div className={styles.sectionOne}>
      <Container>
        <div className={styles.container}>
          <img src={`${import.meta.env.VITE_API_URL}${data.planosSeguros.image}`} alt="Slide 1" />
          <div className={styles.text}>
            <h3>{data.planosSeguros.title}</h3>
            <p>
              {data.planosSeguros.description}
            </p>
          </div>
          <div className={styles.overlay_1}></div>
        </div>
      </Container>
    </div>
  );
}

export default SectionOne;
