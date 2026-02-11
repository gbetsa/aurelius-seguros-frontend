import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import styles from "./styles.module.css";

import { useContext } from "react";
import { DataContext } from "../../../../context/dataContext";

function SwiperCarrousel() {
  const { data } = useContext(DataContext);

  const windowWidth = window.innerWidth;

  return (
    <Swiper
      modules={[Autoplay]}
      spaceBetween={30}
      slidesPerView={
        data?.seguradoras?.seguradorasSectionTwo?.length <
        (windowWidth >= 1024 ? 5 : 2)
          ? data.seguradoras.seguradorasSectionTwo.length
          : windowWidth >= 1024
          ? 5
          : 2
      }
      loop={true}
      autoplay={{ delay: 2000, pauseOnMouseEnter: true }}
      className={styles.swiper}
    >
      {data.seguradoras.seguradorasSectionTwo.map((item, index) => (
        <SwiperSlide className={styles.swiperSlide}>
          <div className={styles.container}>
            <img
              src={`${import.meta.env.VITE_API_URL}${item.image}`}
              alt={`item ${index + 1}`}
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default SwiperCarrousel;
