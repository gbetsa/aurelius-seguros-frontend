import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import styles from "./styles.module.css";

import { useContext } from "react";
import { DataContext } from "../../../../context/dataContext";

function SwiperCarrousel() {
  const { data } = useContext(DataContext);

  const windowWidth = window.innerWidth;

  return (
    <Swiper
      modules={[Autoplay, Navigation]}
      spaceBetween={30}
      slidesPerView={
        windowWidth >= 1024 ? 3 : 1}
      loop={true}
      autoplay={{ delay: 5000, pauseOnMouseEnter: true }}
      navigation={true}
      className={styles.swiper}
    >

      {
        data.home.homeSectionSeven.map((item, index) => (
          <SwiperSlide className={styles.swiperSlide} key={index}>
            <div className={styles.container}>
              <img src={`${import.meta.env.VITE_API_URL}${item.image}`} alt={`Slide ${index + 1}`} />
              <div className={styles.text}>
                <h4>{item.name}</h4>
                <p>{item.city}/{item.state}</p>
              </div>
            </div>
            <p>
              <span className={styles.quote}>"</span>
              <span className={styles.quote_2}>""""</span>
              {item.description}
            </p>
          </SwiperSlide>
        ))
      }

    </Swiper>
  );
}

export default SwiperCarrousel;
