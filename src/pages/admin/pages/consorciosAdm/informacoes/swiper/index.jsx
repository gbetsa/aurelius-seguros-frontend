import { useEffect, useContext, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";

import styles from "./styles.module.css";
import { DataContext } from "../../../../../../context/dataContext";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "react-confirm-alert/src/react-confirm-alert.css";

import Arrow from "../../../../../../assets/arrow-down.svg";

import { auth } from "../../../../../../firebase.js";

function SwiperCarrousel() {
  const { data } = useContext(DataContext);
  const [slides, setSlides] = useState([]);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);

  const [openIndex, setOpenIndex] = useState(null);
  const [selectedSlideIndex, setSelectedSlideIndex] = useState(0);

  const toggle = (itemIndex, infoIndex) => {
    const uniqueKey = `${itemIndex}-${infoIndex}`;
    setOpenIndex(openIndex === uniqueKey ? null : uniqueKey);
  };

  // Atualiza token
  useEffect(() => {
    async function fetchToken() {
      if (auth.currentUser) {
        const idToken = await auth.currentUser.getIdToken(true);
        setToken(idToken);
      }
    }

    fetchToken();
    const unsubscribe = auth.onIdTokenChanged((user) => {
      if (user) {
        user.getIdToken(true).then(setToken);
      } else {
        setToken(null);
      }
    });
    return () => unsubscribe();
  }, []);

  // Carrega os dados
  useEffect(() => {
    if (data?.consorcios) {
      setSlides(data.consorcios);
    }
  }, [data]);

  const handleChange = (slideIndex, infoIndex, field, value) => {
    const updated = [...slides];
    updated[slideIndex] = {
      ...updated[slideIndex],
      info: [...updated[slideIndex].info],
    };
    updated[slideIndex].info[infoIndex] = {
      ...updated[slideIndex].info[infoIndex],
      [field]: value,
    };
    setSlides(updated);
  };

  const handleSubmit = async (slideIndex, infoIndex) => {
    setLoading(true);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/consorcios/${slides[slideIndex].id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ info: slides[slideIndex].info }),
        }
      );

      if (res.status === 401 || res.status === 403) {
        toast.error("Sessão expirada. Faça login novamente.");
        await auth.signOut();
        window.location.href = "/login";
        return;
      }

      if (!res.ok) throw new Error("Erro ao atualizar");

      toast.success("Informações atualizadas com sucesso!");
      setOpenIndex(false);
    } catch (err) {
      console.error(err);
      toast.error("Erro ao salvar as informações.");
    }

    setLoading(false);
  };

  if (loading) return <div>Carregando...</div>;

  return (
    <>
      <Swiper
        modules={[Autoplay, Navigation]}
        onSlideChange={(swiper) => setSelectedSlideIndex(swiper.activeIndex)}
        spaceBetween={30}
        slidesPerView={1}
        loop
        className={styles.swiper}
        navigation
      >
        {slides.map((consorcio, slideIndex) => (
          <SwiperSlide className={styles.swiperSlide} key={consorcio.id}>
            <h2>{consorcio.title}</h2>
            {consorcio.info.map((infoItem, infoIndex) => {
              const uniqueKey = `${slideIndex}-${infoIndex}`;
              return (
                <div
                  key={infoItem.id || infoIndex}
                  className={styles.accordionItem}
                >
                  <button
                    className={styles.accordionHeader}
                    onClick={() => toggle(slideIndex, infoIndex)}
                  >
                    <input
                      type="text"
                      value={infoItem.title}
                      onChange={(e) =>
                        handleChange(
                          slideIndex,
                          infoIndex,
                          "title",
                          e.target.value
                        )
                      }
                    />
                    <div className={styles.arrow}>
                      <img
                        src={Arrow}
                        alt="seta"
                        className={`${styles.arrowIcon} ${
                          openIndex === uniqueKey ? styles.open : ""
                        }`}
                      />
                    </div>
                  </button>
                  {openIndex === uniqueKey && (
                    <>
                      <div className={styles.accordionContent}>
                        <p>
                          <input
                            type="text"
                            value={infoItem.description}
                            onChange={(e) =>
                              handleChange(
                                slideIndex,
                                infoIndex,
                                "description",
                                e.target.value
                              )
                            }
                          />
                        </p>
                      </div>
                      <div className={styles.buttons}>
                        <button
                          type="submit"
                          className={styles.save}
                          onClick={() => handleSubmit(slideIndex, infoIndex)}
                        >
                          Salvar
                        </button>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </SwiperSlide>
        ))}
      </Swiper>

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default SwiperCarrousel;
