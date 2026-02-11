import styles from "./styles.module.css";
import SwiperCarrousel from "./swiper";

function Banner1() {
    return (
        <div className={styles.container}>
            <SwiperCarrousel />
        </div>
    );
}

export default Banner1;