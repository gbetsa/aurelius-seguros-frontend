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
  const [showModal, setShowModal] = useState(false);
  const [newSlide, setNewSlide] = useState({
    name: "",
    city: "",
    state: "",
    description: "",
    previewImage: PngBackground,
  });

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
    if (data?.home?.homeSectionSeven) {
      const mapped = data.home.homeSectionSeven.map((slide) => ({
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
    formData.append("id", slide.id);
    formData.append("name", slide.name);
    formData.append("city", slide.city);
    formData.append("state", slide.state);
    formData.append("description", slide.description);
    if (slide.imageFile) {
      formData.append("image", slide.imageFile);
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/home/section-seven/${slide.id}`,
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
        `${import.meta.env.VITE_API_URL}/api/home/section-seven/${id}`,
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

    const { name, city, state, description, imageFile } = newSlide;
    if (!imageFile) {
      toast.error("Selecione uma imagem.");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("city", city);
    formData.append("state", state);
    formData.append("description", description);
    formData.append("image", imageFile);

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/home/section-seven`,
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
        name: "",
        city: "",
        state: "",
        description: "",
        imageFile: null,
        previewImage: PngBackground,
      });
      setShowModal(false);
      toast.success("Slide adicionado!");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao adicionar slide.");
    }
  };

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
          <SwiperSlide key={item.id}>
            <div className={styles.containerAll}>
              <div className={styles.swiperSlide}>
                <div className={styles.container}>
                  <img src={item.previewImage} alt={`Slide ${index + 1}`} />

                  <div className={styles.text}>
                    <h4>{item.name}</h4>
                    <p>
                      {item.city}/{item.state}
                    </p>
                  </div>
                </div>

                <p>
                  <span className={styles.quote}>"</span>
                  <span className={styles.quote_2}>""""</span>
                  {item.description}
                </p>
              </div>

              <div className={styles.form}>
                <form onSubmit={(e) => handleSubmit(e, index)}>
                  <h4>Editar Informações</h4>
                  <div className={styles.group}>
                    <label htmlFor="name">Name</label>
                    <input
                      value={item.name}
                      onChange={(e) =>
                        handleChange(index, "name", e.target.value)
                      }
                      placeholder="Name"
                      id="name"
                      required
                    />
                  </div>
                  <div className={styles.group}>
                    <label htmlFor="city">Cidade</label>
                    <input
                      value={item.city}
                      onChange={(e) =>
                        handleChange(index, "city", e.target.value)
                      }
                      placeholder="city"
                      id="city"
                      required
                    />
                  </div>
                  <div className={styles.group}>
                    <label htmlFor="state">Estado</label>
                    <input
                      value={item.state}
                      onChange={(e) =>
                        handleChange(index, "state", e.target.value)
                      }
                      placeholder="Estado"
                      id="state"
                      required
                    />
                  </div>
                  <div className={styles.group}>
                    <label htmlFor="description">Descrição</label>
                    <input
                      value={item.description}
                      onChange={(e) =>
                        handleChange(index, "description", e.target.value)
                      }
                      placeholder="Descrição"
                      id="description"
                      required
                    />
                  </div>
                  <div className={styles.group}>
                    <label htmlFor="image">Imagem</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleImageChange(index, e.target.files[0])
                      }
                      id="image"
                    />
                  </div>
                  <div className={styles.buttons}>
                    <button type="submit" className={styles.save}>
                      Salvar
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className={styles.delete}
                    >
                      Excluir
                    </button>
                  </div>
                </form>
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
                  <label htmlFor="nameAdd">Nome</label>
                  <input
                    value={newSlide.name}
                    onChange={(e) =>
                      setNewSlide({ ...newSlide, name: e.target.value })
                    }
                    placeholder="Nome"
                    id="nameAdd"
                    required
                  />
                </div>
                <div className={styles.group}>
                  <label htmlFor="cityAdd">Cidade</label>
                  <input
                    value={newSlide.city}
                    onChange={(e) =>
                      setNewSlide({ ...newSlide, city: e.target.value })
                    }
                    placeholder="Cidade"
                    id="cityAdd"
                    required
                  />
                </div>
                <div className={styles.group}>
                  <label htmlFor="stateAdd">Estado</label>
                  <input
                    value={newSlide.state}
                    onChange={(e) =>
                      setNewSlide({ ...newSlide, state: e.target.value })
                    }
                    placeholder="Estado"
                    id="stateAdd"
                    required
                  />
                </div>
                <div className={styles.group}>
                  <label htmlFor="descriptionAdd">Descrição</label>
                  <input
                    value={newSlide.description}
                    onChange={(e) =>
                      setNewSlide({ ...newSlide, description: e.target.value })
                    }
                    placeholder="Descrição"
                    id="descriptionAdd"
                    required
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
