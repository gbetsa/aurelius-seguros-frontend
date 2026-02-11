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

function SwiperCarrousel() {
  const { data } = useContext(DataContext);
  const [slides, setSlides] = useState([]);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const services = [...data.seguros, ...data.consorcios];

  const [showModal, setShowModal] = useState(false);
  const [newSlide, setNewSlide] = useState({
    title: "",
    subtitle: "",
    btnSaibaMais: "",
    imageFile: null,
    previewImage: PngBackground,
  });

  // Atualiza token
  useEffect(() => {
    async function fetchToken() {
      if (auth.currentUser) {
        const idToken = await auth.currentUser.getIdToken(
          /* forceRefresh= */ true
        );
        setToken(idToken);
      }
    }

    fetchToken();

    // Opcional: adicionar listener para atualizar token quando usuário muda
    const unsubscribe = auth.onIdTokenChanged((user) => {
      if (user) {
        user.getIdToken(true).then(setToken);
      } else {
        setToken(null);
      }
    });

    return () => unsubscribe();
  }, []);

  // Carrega os dados do contexto
  useEffect(() => {
    if (data?.home?.homeSectionOne) {
      // Mapeia os slides e inclui um campo de preview de imagem
      const mappedSlides = data.home.homeSectionOne.map((slide) => ({
        ...slide,
        previewImage: `${import.meta.env.VITE_API_URL}${slide.image}`, // imagem original
      }));
      setSlides(mappedSlides);
    }
  }, [data]);

  // Atualiza título, subtítulo, etc.
  const handleChange = (index, field, value) => {
    const updatedSlides = [...slides];
    updatedSlides[index][field] = value;
    setSlides(updatedSlides);
  };

  // Atualiza imagem com preview
  const handleImageChange = (index, file) => {
    const updatedSlides = [...slides];
    updatedSlides[index].imageFile = file;
    updatedSlides[index].previewImage = URL.createObjectURL(file); // preview local
    setSlides(updatedSlides);
  };

  if (!slides || slides.length === 0) {
    return <div>Carregando...</div>;
  }

  const handleSubmit = async (e, index) => {
    e.preventDefault();

    setLoading(true);

    if (!token) {
      toast.error("Token não disponível.");
      return;
    }

    const currentSlide = slides[index];

    const formData = new FormData();
    formData.append("id", currentSlide.id);
    formData.append("title", currentSlide.title);
    formData.append("subtitle", currentSlide.subtitle);
    formData.append("btnSaibaMais", currentSlide.btnSaibaMais);

    if (currentSlide.imageFile) {
      formData.append("image", currentSlide.imageFile); // Apenas se foi alterada
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/home/section-one/${
          currentSlide.id
        }`,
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
        auth.signOut(); // opcional: desloga o Firebase
        window.location.href = "/login";
        return;
      }

      if (!res.ok) throw new Error("Erro ao salvar os dados");
      await res.json();
      toast.success("Dados salvos com sucesso!");
    } catch (error) {
      console.error("Erro ao enviar:", error);
      toast.error("Erro ao salvar os dados.");
    }

    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (slides.length === 1) {
      return toast.error(
        "Não é possível deletar o slide. Sua sessão precisa ter pelo menos um slide."
      );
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

    if (!token) {
      toast.error("Token não disponível.");
      return;
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/home/section-one/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Verifica se o token expirou ou é inválido
      if (res.status === 401 || res.status === 403) {
        toast.error("Sessão expirada. Faça login novamente.");
        await auth.signOut(); // Opcional: desloga do Firebase
        window.location.href = "/login";
        return;
      }

      if (!res.ok) {
        throw new Error("Erro ao deletar o slide");
      }

      toast.success("Slide deletado com sucesso!");
      setSlides((prevSlides) => prevSlides.filter((slide) => slide.id !== id));
    } catch (error) {
      console.error("Erro ao deletar o slide:", error);
      toast.error("Erro ao deletar o slide.");
    }

    setLoading(false);
  };

  const handleAddSlide = async (e) => {
    e.preventDefault();

    const { title, subtitle, imageFile } = newSlide;

    if (!imageFile) {
      toast.error("Selecione uma imagem.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("subtitle", subtitle);
    formData.append("btnSaibaMais", newSlide.btnSaibaMais);
    formData.append("image", imageFile);

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/home/section-one`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      if (!res.ok) throw new Error("Erro ao criar slide");
      const newCreatedSlide = await res.json();

      // Atualiza o preview para incluir o novo slide
      setSlides((prev) => [
        ...prev,
        {
          ...newCreatedSlide,
          previewImage: `${import.meta.env.VITE_API_URL}${
            newCreatedSlide.image
          }`,
        },
      ]);

      toast.success("Slide adicionado com sucesso!");
      setShowModal(false);
      setNewSlide({
        title: "",
        subtitle: "",
        imageFile: null,
        previewImage: PngBackground,
      });
    } catch (error) {
      console.error(error);
      toast.error("Erro ao adicionar slide.");
    }
  };

  if (loading) {
    return <div>Carregando...</div>;
  }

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
        loop={true}
        className={styles.swiper}
        navigation={true}
      >
        {slides.map((item, index) => (
          <SwiperSlide className={styles.swiperSlide} key={item.id}>
            {/* Imagem dinâmica (original ou preview) */}
            <img
              src={item.previewImage}
              alt={`Slide ${item.id}`}
              className={styles.image}
            />

            <div className={styles.text}>
              <h1>{item.title}</h1>
              <h2>{item.subtitle}</h2>
            </div>

            <div className={styles.form}>
              <h4>Editar Informações</h4>
              <form onSubmit={(e) => handleSubmit(e, index)}>
                <div className={styles.group}>
                  <label htmlFor={`title-${index}`}>Título</label>
                  <input
                    type="text"
                    id={`title-${index}`}
                    value={item.title}
                    onChange={(e) =>
                      handleChange(index, "title", e.target.value)
                    }
                    required
                  />
                </div>

                <div className={styles.group}>
                  <label htmlFor={`subtitle-${index}`}>Subtítulo</label>
                  <input
                    type="text"
                    id={`subtitle-${index}`}
                    value={item.subtitle}
                    onChange={(e) =>
                      handleChange(index, "subtitle", e.target.value)
                    }
                    required
                  />
                </div>

                <div className={styles.groups}>
                  <div className={styles.group}>
                    <label htmlFor={`btnSaibaMais-${index}`}>
                      Botão Saiba Mais
                    </label>
                    <select
                      name="btnSaibaMais"
                      id={`btnSaibaMais-${index}`}
                      value={item.btnSaibaMais}
                      onChange={(e) =>
                        handleChange(index, "btnSaibaMais", e.target.value)
                      }
                      required
                    >
                      <option value="">Selecione um serviço</option>
                      {services.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.group}>
                    <label htmlFor={`image-${index}`}>Imagem</label>
                    <input
                      className={styles.fileInput}
                      type="file"
                      id={`image-${index}`}
                      accept="image/*"
                      onChange={(e) =>
                        handleImageChange(index, e.target.files[0])
                      }
                    />
                  </div>
                </div>

                <div className={styles.buttons}>
                  <button className={styles.save} type="submit">
                    Salvar
                  </button>
                  <button
                    className={styles.delete}
                    onClick={() => handleDelete(item.id)}
                    type="button"
                  >
                    Excluir
                  </button>
                </div>
              </form>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <ToastContainer position="top-right" autoClose={3000} />
      {showModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h2>Adicionar Nova Sessão</h2>
            <form onSubmit={handleAddSlide}>
              <div className={styles.modalContent}>
                <div className={styles.group}>
                  <label>Título</label>
                  <input
                    type="text"
                    value={newSlide.title}
                    onChange={(e) =>
                      setNewSlide({ ...newSlide, title: e.target.value })
                    }
                    required
                  />
                </div>
                <div className={styles.group}>
                  <label>Subtítulo</label>
                  <input
                    type="text"
                    value={newSlide.subtitle}
                    onChange={(e) =>
                      setNewSlide({ ...newSlide, subtitle: e.target.value })
                    }
                    required
                  />
                </div>

                <div className={styles.group}>
                  <label>Botão Saiba Mais</label>
                  <select
                    value={newSlide.btnSaibaMais}
                    onChange={(e) =>
                      setNewSlide({
                        ...newSlide,
                        btnSaibaMais: e.target.value,
                      })
                    }
                    required
                  >
                    <option value="">Selecione um serviço</option>
                    {services.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className={styles.group}>
                  <label>Imagem</label>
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
                <div className={styles.modalButtons}>
                  <button type="submit" className={styles.save}>
                    Salvar
                  </button>
                  <button
                    type="button"
                    className={styles.cancel}
                    onClick={() => setShowModal(false)}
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
    </>
  );
}

export default SwiperCarrousel;
