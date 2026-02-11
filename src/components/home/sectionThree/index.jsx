import styles from "./styles.module.css"
import Container from "../../container"

import SwiperCarrousel from "./swiper"

function SectionThree() {
    return (
        <Container>
            <div className={styles.sectionThree}>
                <SwiperCarrousel />
            </div>
        </Container>
    )
}

export default SectionThree