import styles from "./styles.module.css";

import SwiperCarrousel from "./swiper";
function Cards() {
    return (
        <div className={styles.container}>
            <SwiperCarrousel />
        </div>
    );
}

export default Cards