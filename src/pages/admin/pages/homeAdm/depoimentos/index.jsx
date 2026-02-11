import styles from "./styles.module.css";

import SwiperCarrousel from "./swiper";

function Depoimentos(){
    return (
        <div className={styles.container}>
            <SwiperCarrousel />
        </div>
    );
}

export default Depoimentos