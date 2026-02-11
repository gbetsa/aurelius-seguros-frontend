import styles from "./styles.module.css";
import Container from "../../container";

import SwiperCarrousel from "./swiper";

function SectionSeven() {
  return (
    <Container>
      <div className={styles.sectionSeven}>
        <h2>
          A opinião de quem <span>confia</span> na nossa <span>proteção</span>.
        </h2>
        <div>
          <SwiperCarrousel />
        </div>
      </div>
    </Container>
  );
}

export default SectionSeven;
