import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import styles from "./styles.module.css";

import { useContext } from "react";
import { DataContext } from "../../../../context/dataContext";

function SwiperCarrousel() {
  const { data } = useContext(DataContext);

  return (
    <Swiper
      modules={[Autoplay]}
      spaceBetween={30}
      slidesPerView={1}
      loop={true}
      autoplay={{ delay: 5000, pauseOnMouseEnter: true }}
      className={styles.swiper}
    >

      {data.home.homeSectionThree.map((item, index) => (
        <SwiperSlide className={styles.swiperSlide} key={index}>
          <div className={styles.container}>
            <img src={`${import.meta.env.VITE_API_URL}${item.image}`} alt={`Slide ${index + 1}`} />
            <div className={styles.text}>
              <h3>{item.title}</h3>
              <h4>{item.subtitle}</h4>
              <p>{item.description}</p>
            </div>
            <div className={styles.overlay_1}></div>
          </div>
        </SwiperSlide>
        
      ))}
    </Swiper>
  );
}

export default SwiperCarrousel;
