import styles from "./styles.module.css"
import Container from "../../container"

import SwiperCarrousel from "./swiper"

function SectionSix() {
    return (
        <Container>
            <div className={styles.sectionSix}>
                <SwiperCarrousel />
            </div>
        </Container>
    )
}

export default SectionSix