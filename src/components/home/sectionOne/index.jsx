import styles from "./styles.module.css"
import SwiperCarrousel from "./swiper"

function SectionOne(){

    return(
        <section className={styles.sectionOne}>
            <div className={styles.overlay_1}></div>
            <SwiperCarrousel />
            <div className={styles.overlay_2}></div>
        </section>
    )
}

export default SectionOne