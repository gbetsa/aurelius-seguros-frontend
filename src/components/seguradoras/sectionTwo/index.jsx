import styles from "./styles.module.css";

import Container from "../../container";

import { useContext } from "react";
import { DataContext } from "../../../context/dataContext";

function SectionTwo() {
  const { data } = useContext(DataContext);

  return(
    <div className={styles.sectionTwo}>
        <Container>
            <div className={styles.cards}>

                {data.seguradoras.seguradorasSectionTwo.map((item, index) => (
                    <div className={styles.card} key={item.id}>
                        <img src={`${import.meta.env.VITE_API_URL}${item.image}`} alt={`Slide ${index + 1}`} />
                    </div>
                ))}

            </div>
        </Container>
    </div>
  );
}

export default SectionTwo