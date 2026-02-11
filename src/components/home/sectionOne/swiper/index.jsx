import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import styles from "./styles.module.css";

import ButtonCta from "../../../buttonCta";

import { useContext } from "react";
import { DataContext } from "../../../../context/dataContext";
import { useModal } from "../../../../context/modalContext";

import { useNavigate } from "react-router-dom";

function SwiperCarrousel() {
  const { data } = useContext(DataContext);
  const services = [...data.seguros, ...data.consorcios];
  const { openModal } = useModal();

  const navigate = useNavigate();
  return (
    <Swiper
      modules={[Autoplay]}
      spaceBetween={0}
      slidesPerView={1}
      loop={true}
      autoplay={{ delay: 7000 }}
      className={styles.swiper}
    >
      {data.home.homeSectionOne.map((item) => (
        <SwiperSlide className={styles.swiperSlide} key={item.id}>
          <img
            src={`${import.meta.env.VITE_API_URL}${item.image}`}
            alt={`Slide ${item.id}`}
          />
          <div className={styles.text}>
            <h1>{item.title}</h1>
            <h2>{item.subtitle}</h2>
            <div className={styles.cta}>
              <ButtonCta
                text="Saiba Mais"
                onClick={() => {
                  const match = services.find(
                    (service) => service.title === item.btnSaibaMais
                  );

                  if (match) {
                    // Determina o tipo pelo path base
                    const isSeguro = data.seguros.some(
                      (s) => s.id === match.id
                    );
                    const path = isSeguro ? "seguros" : "consorcios";
                    navigate(`/${path}#${match.id}`);
                  } else {
                    console.warn("Serviço não encontrado:", item.btnSaibaMais);
                  }
                }}
              />

              <ButtonCta
                text="Solicite Uma Cotação Agora Mesmo!"
                onClick={openModal}
              />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default SwiperCarrousel;
