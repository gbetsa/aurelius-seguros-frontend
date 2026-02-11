import { useEffect, useContext, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";

import styles from "./styles.module.css";
import { DataContext } from "../../../../../../context/dataContext";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { auth } from "../../../../../../firebase.js";

function SwiperCarrousel() {
  const { data } = useContext(DataContext);
  const [slides, setSlides] = useState([]);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);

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

  // Carrega dados dos slides
  useEffect(() => {
    if (data?.quemSomos.quemSomosSectionTwo.cards) {
      const mapped = data.quemSomos.quemSomosSectionTwo.cards.map((slide) => ({
        ...slide,
        previewImage: `${import.meta.env.VITE_API_URL}${slide.icon}`,
        imageFile: null,
      }));
      setSlides(mapped);
    }
  }, [data]);

  const handleChange = (index, field, value) => {
    const updated = [...slides];
    updated[index][field] = value;
    setSlides(updated);
  };

  const handleImageChange = (index, file) => {
    const updated = [...slides];
    updated[index].imageFile = file;
    updated[index].previewImage = URL.createObjectURL(file);
    setSlides(updated);
  };

  const handleSubmit = async (e, index) => {
    e.preventDefault();
    setLoading(true);

    const slide = slides[index];
    const formData = new FormData();

    formData.append("id", slide.id);
    formData.append("title", slide.title);
    formData.append("description", slide.description);
    if (slide.imageFile) {
      formData.append("icon", slide.imageFile);
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/quem-somos/cards/${slide.id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      if (res.status === 401 || res.status === 403) {
        toast.error("Sessão expirada. Faça login novamente.");
        await auth.signOut();
        window.location.href = "/login";
        return;
      }

      if (!res.ok) throw new Error("Erro ao atualizar");

      toast.success("Slide atualizado com sucesso!");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao salvar o slide.");
    }

    setLoading(false);
  };

  if (loading) return <div>Carregando...</div>;

  return (
    <>
      <Swiper
        modules={[Autoplay, Navigation]}
        spaceBetween={30}
        slidesPerView={1}
        loop
        className={styles.swiper}
        navigation
      >
        {slides.map((item, index) => (
          <SwiperSlide className={styles.swiperSlide} key={item.id}>
            <div className={styles.container}>
              <div className={styles.cards}>
                <div className={styles.card}>
                  <img src={item.previewImage} alt={`Slide ${index + 1}`} />
                  <div className={styles.text}>
                    <h3>{item.title}</h3>
                    {item.description.includes("\n") ? (
                      item.description
                        .split("\n")
                        .map((line, i) => <p key={i}>{line}</p>)
                    ) : (
                      <p>{item.description}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className={styles.form}>
                <form onSubmit={(e) => handleSubmit(e, index)}>
                  <h4>Editar Informações</h4>

                  <div className={styles.group}>
                    <label htmlFor={`title-${index}`}>Título</label>
                    <input
                      id={`title-${index}`}
                      value={item.title}
                      onChange={(e) =>
                        handleChange(index, "title", e.target.value)
                      }
                      placeholder="Título"
                      required
                    />
                  </div>

                  <div className={styles.group}>
                    <label htmlFor="description">Descrição</label>
                    {item.description.includes("\n") ? (
                      <textarea
                        value={item.description}
                        onChange={(e) =>
                          handleChange(index, "description", e.target.value)
                        }
                        placeholder="Descrição"
                        id="description"
                        required
                      />
                    ) : (
                      <input
                        value={item.description}
                        onChange={(e) =>
                          handleChange(index, "description", e.target.value)
                        }
                        placeholder="Descrição"
                        id="description"
                        required
                      />
                    )}
                  </div>

                  <div className={styles.group}>
                    <label htmlFor={`image-${index}`}>Imagem</label>
                    <input
                      id={`image-${index}`}
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleImageChange(index, e.target.files[0])
                      }
                    />
                  </div>

                  <div className={styles.buttons}>
                    <button type="submit" className={styles.save}>
                      Salvar
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default SwiperCarrousel;
