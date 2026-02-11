import { useEffect, useContext, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";

import styles from "./styles.module.css";
import { DataContext } from "../../../../../../context/dataContext";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";
import "./confirmeAlert.css";

import PngBackground from "../../../../../../assets/png-background.jpg";
import { auth } from "../../../../../../firebase.js";

import Editor from "../editor/index.jsx";

function SwiperCarrousel() {
  const { data } = useContext(DataContext);
  const [slides, setSlides] = useState([]);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [newSlide, setNewSlide] = useState({
    title: "",
    description: "",
    article: "",
    date: "",
    imageFile: null,
    previewImage: PngBackground,
    video: "",
  });

  function resetDate(date) {
    let [day, month, year] = date.split("/");

    if (day.startsWith("0")) day = day.slice(1);

    const months = [
      "janeiro",
      "fevereiro",
      "março",
      "abril",
      "maio",
      "junho",
      "julho",
      "agosto",
      "setembro",
      "outubro",
      "novembro",
      "dezembro",
    ];

    month = months[parseInt(month) - 1];
    return `${day} de ${month} de ${year}`;
  }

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
    if (data?.blogArticles) {
      const mapped = data.blogArticles.map((slide) => ({
        ...slide,
        previewImage: `${import.meta.env.VITE_API_URL}${slide.image}`,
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

    const today = new Date();

    formData.append("date", today);
    formData.append("id", slide.id);
    formData.append("title", slide.title);

    formData.append("description", slide.description);
    formData.append("article", slide.article);
    if (slide.imageFile) {
      formData.append("image", slide.imageFile);
    }

    if (slide.video) {
      formData.append("video", slide.video);
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/blog/articles/${slide.id}`,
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

  const handleDelete = async (id) => {
    if (slides.length === 1) {
      toast.error("Sua sessão precisa ter pelo menos um slide.");
      return;
    }

    confirmAlert({
      title: "Confirmação",
      message: "Tem certeza que deseja deletar esse slide?",
      buttons: [
        {
          label: "Sim",
          onClick: () => deleteSlide(id),
        },
        {
          label: "Não",
        },
      ],
    });
  };

  const deleteSlide = async (id) => {
    setLoading(true);

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/blog/articles/${id}`,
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

      setSlides((prev) => prev.filter((s) => s.id !== id));
      toast.success("Slide deletado!");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao deletar slide.");
    }

    setLoading(false);
  };

  const handleAddSlide = async (e) => {
    e.preventDefault();

    const { title, date, description, article, imageFile } = newSlide;
    if (!imageFile) {
      toast.error("Selecione uma imagem.");
      return;
    }

    const today = new Date();

    const formData = new FormData();
    formData.append("date", today);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("article", article);
    formData.append("image", imageFile);

    if (newSlide.video) {
      formData.append("video", newSlide.video);
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/blog/articles`,
        {
          method: "POST",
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

      if (!res.ok) throw new Error("Erro ao criar");

      const created = await res.json();
      setSlides((prev) => [
        ...prev,
        {
          ...created,
          previewImage: `${import.meta.env.VITE_API_URL}${created.image}`,
        },
      ]);

      setNewSlide({
        title: "",
        date: "",
        description: "",
        article: "",
        imageFile: null,
        previewImage: PngBackground,
        video: "",
      });
      setShowModal(false);
      toast.success("Slide adicionado!");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao adicionar slide.");
    }
  };

  function convertToEmbedUrl(url) {
    if (!url) return "";

    const youtubeRegex =
      /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/;
    const match = url.match(youtubeRegex);
    if (match && match[1]) {
      const videoId = match[1];
      return `https://www.youtube.com/embed/${videoId}?controls=0&modestbranding=1&rel=0`;
    }

    return url;
  }

  function autoResize(e) {
    const textarea = e.target;
    textarea.style.height = "auto"; // reseta a altura para recalcular
    textarea.style.height = textarea.scrollHeight + "px";
  }

  if (loading) return <div>Carregando...</div>;

  return (
    <>
      <div className={styles.actions}>
        <button onClick={() => setShowModal(true)} className={styles.addButton}>
          + Adicionar Sessão
        </button>
      </div>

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
                <div className={styles.card} key={index}>
                  <div className={styles.content}>
                    <div className={styles.text}>
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) =>
                          handleChange(index, "title", e.target.value)
                        }
                        placeholder="Título"
                        className={styles.title}
                        required
                      />
                      <textarea
                        className={styles.description}
                        value={item.description}
                        onChange={(e) => {
                          handleChange(index, "description", e.target.value);
                          autoResize(e);
                        }}
                        onInput={autoResize}
                        placeholder="Descrição"
                        id={`description-${index}`}
                        required
                        ref={(el) => el && autoResize({ target: el })}
                      />
                      <p className={styles.date}>
                        Publicado em {resetDate(item.date)}
                      </p>

                      <Editor
                        value={item.article}
                        onChange={(value) =>
                          handleChange(index, "article", value)
                        }
                      />
                    </div>
                    <div className={styles.imageVideo}>
                      <div className={styles.imageContainer}>
                        <img
                          src={
                            item.previewImage
                              ? item.previewImage
                              : `${import.meta.env.VITE_API_URL}${item.image}`
                          }
                          alt={`Slide ${index + 1}`}
                        />
                        <label className={styles.overlayButton}>
                          Alterar imagem
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              handleImageChange(index, e.target.files[0])
                            }
                            className={styles.hiddenInput}
                          />
                        </label>
                      </div>

                      <div className={styles.videoContainer}>
                        {item.video && (
                          <iframe
                            src={convertToEmbedUrl(item.video)}
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                          ></iframe>
                        )}
                        <div className={styles.overlayButton}>
                          <input
                            type="text"
                            value={item.video || ""}
                            onChange={(e) =>
                              handleChange(index, "video", e.target.value)
                            }
                            placeholder="Cole o link do YouTube"
                            className={styles.videoInput}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={styles.buttons}>
                    <button
                      type="button"
                      className={styles.save}
                      onClick={(e) => handleSubmit(e, index)}
                    >
                      Salvar
                    </button>
                    <button
                      type="button"
                      className={styles.delete}
                      onClick={() => handleDelete(item.id)}
                    >
                      Excluir
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {showModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h2>Adicionar Nova Sessão</h2>
            <form onSubmit={handleAddSlide}>
              <div className={styles.modalContent}>
                <div className={styles.group}>
                  <label htmlFor="title">Título</label>
                  <input
                    value={newSlide.title}
                    onChange={(e) =>
                      setNewSlide({ ...newSlide, title: e.target.value })
                    }
                    placeholder="Título"
                    id="title"
                    required
                  />
                </div>
                <div className={styles.group}>
                  <label htmlFor="description">Descrição</label>
                  <input
                    value={newSlide.description}
                    onChange={(e) =>
                      setNewSlide({ ...newSlide, description: e.target.value })
                    }
                    placeholder="Descrição"
                    id="description"
                    required
                  />
                </div>

                <div className={styles.group}>
                  <label htmlFor="article">Article</label>
                  <Editor
                    value={newSlide.article}
                    onChange={(value) =>
                      setNewSlide({ ...newSlide, article: value })
                    }
                    className="modal"
                  />
                </div>

                <div className={styles.group}>
                  <label htmlFor="image">Imagem</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      setNewSlide({
                        ...newSlide,
                        imageFile: file,
                        previewImage: URL.createObjectURL(file),
                      });
                    }}
                    required
                  />
                </div>

                <div className={styles.group}>
                  <label htmlFor="video">Link do YouTube</label>
                  <input
                    value={newSlide.video}
                    onChange={(e) =>
                      setNewSlide({ ...newSlide, video: e.target.value })
                    }
                    placeholder="Link do YouTube"
                    id="video"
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
              {newSlide.previewImage && (
                <div className={styles.preview}>
                  <img
                    src={newSlide.previewImage}
                    alt="Preview"
                    className={styles.previewImage}
                  />
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default SwiperCarrousel;
