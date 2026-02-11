import { useEffect, useContext, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";

import styles from "./styles.module.css";
import { DataContext } from "../../../../../../context/dataContext";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "react-confirm-alert/src/react-confirm-alert.css";

import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";
import "./confirmeAlert.css";

import Arrow from "../../../../../../assets/arrow-down.svg";

import { auth } from "../../../../../../firebase.js";

function SwiperCarrousel() {
  const { data } = useContext(DataContext);
  const [slides, setSlides] = useState([]);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [newSlide, setNewSlide] = useState({
    faq: [{ question: "", answer: "" }],
  });

  const [openIndex, setOpenIndex] = useState(null);
  const [selectedSlideIndex, setSelectedSlideIndex] = useState(0);

  const toggle = (itemIndex, faqIndex) => {
    const uniqueKey = `${itemIndex}-${faqIndex}`;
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

  const handleChange = (slideIndex, faqIndex, field, value) => {
    const updated = [...slides];
    updated[slideIndex] = {
      ...updated[slideIndex],
      faq: [...updated[slideIndex].faq],
    };
    updated[slideIndex].faq[faqIndex] = {
      ...updated[slideIndex].faq[faqIndex],
      [field]: value,
    };
    setSlides(updated);
  };

  const handleSubmit = async (slideIndex, faqIndex) => {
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
          body: JSON.stringify({ faq: slides[slideIndex].faq }),
        }
      );

      if (res.status === 401 || res.status === 403) {
        toast.error("Sessão expirada. Faça login novamente.");
        await auth.signOut();
        window.location.href = "/login";
        return;
      }

      if (!res.ok) throw new Error("Erro ao atualizar");

      toast.success("FAQ atualizado com sucesso!");
      setOpenIndex(false);
    } catch (err) {
      console.error(err);
      toast.error("Erro ao salvar o FAQ.");
    }

    setLoading(false);
  };

  const handleDelete = async (slideIndex, faqIndex) => {
    const faq = slides[slideIndex].faq;
    if (faq.length === 1) {
      toast.error("Sua sessão precisa ter pelo menos um slide.");
      return;
    }

    confirmAlert({
      title: "Confirmação",
      message: "Tem certeza que deseja deletar esse slide?",
      buttons: [
        {
          label: "Sim",
          onClick: () => deleteSlide(slideIndex, faqIndex),
        },
        {
          label: "Não",
        },
      ],
    });
  };

  const deleteSlide = async (slideIndex, faqIndex) => {
    setLoading(true);

    const slide = slides[slideIndex];
    const faqItem = slide?.faq?.[faqIndex];

    if (!slide || !faqItem) {
      console.error("Slide ou FAQ não encontrado");
      setLoading(false);
      return;
    }

    const idConsorcio = slide.id;
    const idFaq = faqItem.id;

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/consorcios/${idConsorcio}/faq/${idFaq}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.status === 401 || res.status === 403) {
        toast.error("Sessão expirada. Faça login novamente.");
        await auth.signOut();
        window.location.href = "/login";
        return;
      }

      if (!res.ok) throw new Error("Erro ao deletar");

      // Atualiza apenas a lista de FAQ daquele slide
      setSlides((prev) => {
        const updatedSlides = [...prev];
        updatedSlides[slideIndex] = {
          ...updatedSlides[slideIndex],
          faq: updatedSlides[slideIndex].faq.filter(
            (_, idx) => idx !== faqIndex
          ),
        };
        return updatedSlides;
      });

      toast.success("FAQ deletado com sucesso!");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao deletar FAQ.");
    }

    setLoading(false);
  };

  const handleAddSlide = async (e, slideIndex) => {
    e.preventDefault();

    const { question, answer } = newSlide;
    const idConsorcio = slides[slideIndex].id;

    if (!question || !answer) {
      toast.error("Preencha todos os campos.");
      return;
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/consorcios/${idConsorcio}/faq`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ question, answer }),
        }
      );

      if (res.status === 401 || res.status === 403) {
        toast.error("Sessão expirada. Faça login novamente.");
        await auth.signOut();
        window.location.href = "/login";
        return;
      }

      if (!res.ok) throw new Error("Erro ao adicionar FAQ");

      const created = await res.json();

      setSlides((prev) => {
        const updated = [...prev];
        updated[slideIndex] = {
          ...updated[slideIndex],
          faq: [...updated[slideIndex].faq, created],
        };
        return updated;
      });

      setNewSlide({ question: "", answer: "" });
      setShowModal(false);
      toast.success("FAQ adicionado com sucesso!");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao adicionar FAQ.");
    }
  };

  if (loading) return <div>Carregando...</div>;

  return (
    <>
      <div className={styles.actions}>
        <button
          onClick={() => {
            setShowModal(true);
            setNewSlide({ question: "", answer: "" });
            setSelectedSlideIndex(slideIndex);
          }}
          className={styles.addButton}
        >
          + Adicionar Sessão
        </button>
      </div>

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
            {consorcio.faq.map((faqItem, faqIndex) => {
              const uniqueKey = `${slideIndex}-${faqIndex}`;
              return (
                <div
                  key={faqItem.id || faqIndex}
                  className={styles.accordionItem}
                >
                  <button
                    className={styles.accordionHeader}
                    onClick={() => toggle(slideIndex, faqIndex)}
                  >
                    <input
                      type="text"
                      value={faqItem.question}
                      onChange={(e) =>
                        handleChange(
                          slideIndex,
                          faqIndex,
                          "question",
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
                            value={faqItem.answer}
                            onChange={(e) =>
                              handleChange(
                                slideIndex,
                                faqIndex,
                                "answer",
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
                          onClick={() => handleSubmit(slideIndex, faqIndex)}
                        >
                          Salvar
                        </button>
                        <button
                          type="button"
                          className={styles.delete}
                          onClick={() => handleDelete(slideIndex, faqIndex)}
                        >
                          Excluir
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

      {showModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h2>Adicionar Nova Sessão</h2>
            <form onSubmit={(e) => handleAddSlide(e, selectedSlideIndex)}>
              <div className={styles.modalContent}>
                <div className={styles.group}>
                  <label htmlFor="question">Pergunta</label>
                  <input
                    value={newSlide.question}
                    onChange={(e) =>
                      setNewSlide({ ...newSlide, question: e.target.value })
                    }
                    placeholder="Pergunta"
                    id="pergunta"
                    required
                  />
                </div>
                <div className={styles.group}>
                  <label htmlFor="answer">Resposta</label>
                  <input
                    value={newSlide.answer}
                    onChange={(e) =>
                      setNewSlide({ ...newSlide, answer: e.target.value })
                    }
                    placeholder="Resposta"
                    id="answer"
                    required
                  />
                </div>

                <div className={styles.modalButtons}>
                  <button type="submit" className={styles.save}>
                    Salvar
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className={styles.cancel}
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default SwiperCarrousel;
