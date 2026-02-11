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

import PngBackground from "../../../../../../assets/png-background.jpg";
import { auth } from "../../../../../../firebase.js";

function SwiperCarrousel() {
  const { data } = useContext(DataContext);
  const [slides, setSlides] = useState([]);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [newSlide, setNewSlide] = useState({
    title: "",
    description: "",
    iconFile: null,
    imageFile: null,
    previewIcon: PngBackground,
    previewImage: PngBackground,
    info: [
      { title: "O que é o Consorcio?", description: "", position: 1 },
      { title: "Por que contratar?", description: "", position: 2 },
      { title: "Para quem é indicado?", description: "", position: 3 },
      { title: "Como funciona?", description: "", position: 4 },
      { title: "Documentação necessária", description: "", position: 5 },
      { title: "Benefícios do Consorcio", description: "", position: 6 },
    ],
    faq: [
      {
        question: "",
        answer: "",
      },
    ],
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
    if (data?.consorcios) {
      const mapped = data.consorcios.map((slide) => ({
        ...slide,
        previewImage: `${import.meta.env.VITE_API_URL}${slide.image}`,
        previewIcon: `${import.meta.env.VITE_API_URL}${slide.icon}`,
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

  const handleIconChange = (index, file) => {
    const updated = [...slides];
    updated[index].iconFile = file;
    updated[index].previewIcon = URL.createObjectURL(file);
    setSlides(updated);
  };

  const updateInfoField = (index, field, value) => {
    setNewSlide((prev) => ({
      ...prev,
      info: prev.info.map((item, idx) =>
        idx === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const updateFaqField = (index, field, value) => {
    setNewSlide((prev) => ({
      ...prev,
      faq: prev.faq.map((item, idx) =>
        idx === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const addFaq = () => {
    setNewSlide((prev) => {
      if (prev.faq.length >= 4) {
        toast.warn("Limite de 4 perguntas atingido.");
        return prev;
      }
      return {
        ...prev,
        faq: [...prev.faq, { question: "", answer: "" }],
      };
    });
  };

  const removeFaq = () => {
    setNewSlide((prev) => ({
      ...prev,
      faq: prev.faq.length > 1 ? prev.faq.slice(0, -1) : prev.faq,
    }));
  };

  const handleSubmit = async (e, index) => {
    e.preventDefault();
    setLoading(true);

    const slide = slides[index];
    const formData = new FormData();
    formData.append("id", slide.id);
    formData.append("title", slide.title);
    formData.append("description", slide.description);
    if (slide.iconFile) {
      formData.append("icon", slide.iconFile);
    }
    if (slide.imageFile) {
      formData.append("image", slide.imageFile);
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/consorcios/${slide.id}`,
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

  const handleDelete = (id) => {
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

    if (!token) {
      toast.error("Token não disponível.");
      return;
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/consorcios/${id}`,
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
    setLoading(true);

    const { title, description, iconFile, imageFile, faq, info } = newSlide;
    if (!imageFile) {
      toast.error("Selecione uma imagem.");
      return;
    }

    if (!faq?.length || !info?.length) {
      toast.error("Os campos 'info' e 'FAQ' devem estar preenchidos.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("icon", iconFile);
    formData.append("image", imageFile);
    formData.append("faq", JSON.stringify(faq));
    formData.append("info", JSON.stringify(info));

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/consorcios`,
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
        description: "",
        imageFile: null,
        iconFile: null,
        previewImage: PngBackground,
        info: [
          { title: "O que é o Seguro?", description: "" },
          { title: "Por que contratar?", description: "" },
          { title: "Para quem é indicado?", description: "" },
          { title: "Como funciona?", description: "" },
          { title: "Documentação necessária", description: "" },
          { title: "Beneficios do plano", description: "" },
        ],
        faq: [{ question: "", answer: "" }],
      });
      setShowModal(false);
      toast.success("Slide adicionado!");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao adicionar slide.");
    }

    setLoading(false);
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
          <SwiperSlide className={styles.swiperSlide} key={item.id}>
            <div className={styles.container}>
              <div className={styles.content}>
                <div className={styles.card}>
                  <div className={styles.icon}>
                    <img src={item.previewIcon} alt={item.title} />
                  </div>
                  <div className={styles.text}>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              </div>
              <div className={styles.imagePreview}>
                <img src={item.previewImage} alt="" />
              </div>
            </div>

            <div className={styles.form}>
              <form onSubmit={(e) => handleSubmit(e, index)}>
                <h4>Editar Informações</h4>
                <div className={styles.group}>
                  <label htmlFor="title">Título</label>
                  <input
                    value={item.title}
                    onChange={(e) =>
                      handleChange(index, "title", e.target.value)
                    }
                    placeholder="Título"
                    id="title"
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
                  <label htmlFor="icon"> Ícone</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleIconChange(index, e.target.files[0])}
                    id="icon"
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
          </SwiperSlide>
        ))}
      </Swiper>

      {showModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h2>Adicionar Nova Sessão</h2>
            <form onSubmit={handleAddSlide}>
              <div className={styles.modalContent}>
                <div className={styles.seg}>
                  <h4>Consorcio</h4>
                  <div className={styles.group}>
                    <input
                      value="Titulo"
                      disabled
                      id="title0"
                      className={styles.inputDisabled}
                    />
                    <input
                      value={newSlide.title}
                      onChange={(e) =>
                        setNewSlide({ ...newSlide, title: e.target.value })
                      }
                      placeholder="Título"
                      id="title"
                      required
                      maxLength={30}
                    />
                  </div>
                  <div className={styles.group}>
                    <input
                      value="Descrição"
                      disabled
                      id="description0"
                      className={styles.inputDisabled}
                    />
                    <input
                      value={newSlide.description}
                      onChange={(e) =>
                        setNewSlide({
                          ...newSlide,
                          description: e.target.value,
                        })
                      }
                      placeholder="Descrição"
                      id="description"
                      required
                    />
                  </div>
                  <div className={styles.group}>
                    <input
                      value="ícone"
                      disabled
                      id="icon"
                      className={styles.inputDisabled}
                    />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        setNewSlide({
                          ...newSlide,
                          iconFile: file,
                          previewIcon: URL.createObjectURL(file),
                        });
                      }}
                      required
                    />
                  </div>
                  <div className={styles.group}>
                    <input
                      value="Imagem"
                      disabled
                      id="imagem0"
                      className={styles.inputDisabled}
                    />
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
                </div>
                <div className={styles.group + " " + styles.info}>
                  <h4>Informações</h4>
                  <input
                    value={newSlide.info[0].title}
                    onChange={(e) =>
                      updateInfoField(0, "title", e.target.value)
                    }
                    placeholder="Título da seção 1"
                    id="info-0-title"
                    required
                    className={styles.inputInfo}
                    maxLength={100}
                  />

                  <input
                    value={newSlide.info[0].description}
                    onChange={(e) =>
                      updateInfoField(0, "description", e.target.value)
                    }
                    placeholder="Descrição da seção 1"
                    id="info-0-description"
                    required
                  />

                  <input
                    value={newSlide.info[1].title}
                    onChange={(e) =>
                      updateInfoField(1, "title", e.target.value)
                    }
                    placeholder="Título da seção 2"
                    id="info-1-title"
                    required
                    className={styles.inputInfo}
                    maxLength={100}
                  />

                  <input
                    value={newSlide.info[1].description}
                    onChange={(e) =>
                      updateInfoField(1, "description", e.target.value)
                    }
                    placeholder="Descrição da seção 2"
                    id="info-1-description"
                    required
                  />

                  <input
                    value={newSlide.info[2].title}
                    onChange={(e) =>
                      updateInfoField(2, "title", e.target.value)
                    }
                    placeholder="Título da seção 3"
                    id="info-2-title"
                    required
                    className={styles.inputInfo}
                    maxLength={100}
                  />

                  <input
                    value={newSlide.info[2].description}
                    onChange={(e) =>
                      updateInfoField(2, "description", e.target.value)
                    }
                    placeholder="Descrição da seção 3"
                    id="info-2-description"
                    required
                  />

                  <input
                    value={newSlide.info[3].title}
                    onChange={(e) =>
                      updateInfoField(3, "title", e.target.value)
                    }
                    placeholder="Título da seção 4"
                    id="info-3-title"
                    required
                    className={styles.inputInfo}
                    maxLength={100}
                  />

                  <input
                    value={newSlide.info[3].description}
                    onChange={(e) =>
                      updateInfoField(3, "description", e.target.value)
                    }
                    placeholder="Descrição da seção 4"
                    id="info-3-description"
                    required
                  />

                  <input
                    value={newSlide.info[4].title}
                    onChange={(e) =>
                      updateInfoField(4, "title", e.target.value)
                    }
                    placeholder="Título da seção 5"
                    id="info-4-title"
                    required
                    className={styles.inputInfo}
                    maxLength={100}
                  />

                  <input
                    value={newSlide.info[4].description}
                    onChange={(e) =>
                      updateInfoField(4, "description", e.target.value)
                    }
                    placeholder="Descrição da seção 5"
                    id="info-4-description"
                    required
                  />

                  <input
                    value={newSlide.info[5].title}
                    onChange={(e) =>
                      updateInfoField(5, "title", e.target.value)
                    }
                    placeholder="Título da seção 6"
                    id="info-5-title"
                    required
                    className={styles.inputInfo}
                    maxLength={100}
                  />

                  <input
                    value={newSlide.info[5].description}
                    onChange={(e) =>
                      updateInfoField(5, "description", e.target.value)
                    }
                    placeholder="Descrição da seção 6"
                    id="info-5-description"
                    required
                  />
                </div>

                <div className={styles.group + " " + styles.faq}>
                  <h4>Faq</h4>
                  {newSlide.faq.map((item, idx) => (
                    <div key={idx} className={styles.group}>
                      <input
                        value={item.question}
                        onChange={(e) =>
                          updateFaqField(idx, "question", e.target.value)
                        }
                        placeholder={`Pergunta ${idx + 1}`}
                        id={`faq-${idx}-question`}
                        required
                        maxLength={255}
                      />
                      <input
                        value={item.answer}
                        onChange={(e) =>
                          updateFaqField(idx, "answer", e.target.value)
                        }
                        placeholder={`Resposta ${idx + 1}`}
                        id={`faq-${idx}-answer`}
                        required
                        maxLength={255}
                      />
                    </div>
                  ))}
                  <div className={styles.faqButtons}>
                    {newSlide.faq.length < 4 && (
                      <button type="button" onClick={addFaq}>
                        Adicionar
                      </button>
                    )}
                    {newSlide.faq.length > 1 && (
                      <button type="button" onClick={removeFaq}>
                        Remover
                      </button>
                    )}
                  </div>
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
