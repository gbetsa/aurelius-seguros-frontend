import styles from "./styles.module.css";
import { useEffect, useState, useContext } from "react";
import { DataContext } from "../../../../../context/dataContext";
import { auth } from "../../../../../firebase";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Arrow from "../../../../../assets/arrow-down.svg";

import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";
import "./confirmeAlert.css";

function FaqGeral() {
  const { data } = useContext(DataContext);
  const [token, setToken] = useState(null);
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [newSlide, setNewSlide] = useState({
    question: "",
    answer: "",
  });

  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (itemIndex, faqIndex) => {
    const uniqueKey = `${itemIndex}-${faqIndex}`;
    setOpenIndex(openIndex === uniqueKey ? null : uniqueKey);
  };

  useEffect(() => {
    // Atualiza token
    const fetchToken = async () => {
      if (auth.currentUser) {
        const idToken = await auth.currentUser.getIdToken(true);
        setToken(idToken);
      }
    };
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

  useEffect(() => {
    if (data?.faq.faqGeral) {
      setItem(data.faq.faqGeral);
    }
  }, [data]);

  const handleChange = (index, field, value) => {
    setItem((prev) =>
      prev.map((faq, i) => (i === index ? { ...faq, [field]: value } : faq))
    );
  };

  const handleSubmit = async (index) => {
    const faqItem = item[index];
    setLoading(true);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/faq/geral/${faqItem.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            question: faqItem.question,
            answer: faqItem.answer,
          }),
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

  const handleDelete = async (id) => {
    if (item.length === 1) {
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
        `${import.meta.env.VITE_API_URL}/api/faq/geral/${id}`,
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

      setItem((prev) => prev.filter((s) => s.id !== id));
      toast.success("Slide deletado!");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao deletar slide.");
    }

    setLoading(false);
  };

  const handleAddSlide = async (e) => {
    e.preventDefault();

    const { question, answer } = newSlide;


    if (!question || !answer) {
      toast.error("Preencha todos os campos.");
      return;
    }

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/faq/geral`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question,
          answer,
        }),
      });

      if (res.status === 401 || res.status === 403) {
        toast.error("Sessão expirada. Faça login novamente.");
        await auth.signOut();
        window.location.href = "/login";
        return;
      }

      if (!res.ok) throw new Error("Erro ao criar");

      const created = await res.json();
      setItem((prev) => [
        ...prev,
        {
          ...created,
        },
      ]);

      setNewSlide({
        question: "",
        answer: "",
      });
      setShowModal(false);
      toast.success("Slide adicionado!");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao adicionar slide.");
    }
  };

  if (!item || loading) return <div>Carregando...</div>;

  return (
    <>
      <div className={styles.actions}>
        <button onClick={() => setShowModal(true)} className={styles.addButton}>
          + Adicionar Sessão
        </button>
      </div>
      <div className={styles.container}>
        {item.map((item, index) => {
          const uniqueKey = `${index}-${index}`;

          return (
            <div key={index} className={styles.accordionItem}>
              <button
                className={styles.accordionHeader}
                onClick={() => toggle(index, index)}
              >
                <input
                  type="text"
                  value={item.question}
                  onChange={(e) =>
                    handleChange(index, "question", e.target.value)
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
                        value={item.answer}
                        onChange={(e) =>
                          handleChange(index, "answer", e.target.value)
                        }
                      />
                    </p>
                  </div>
                  <div className={styles.buttons}>
                    <button
                      type="submit"
                      className={styles.save}
                      onClick={() => handleSubmit(index)}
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
                </>
              )}
            </div>
          );
        })}

        {showModal && (
          <div className={styles.modalOverlay}>
            <div className={styles.modal}>
              <h2>Adicionar Nova Sessão</h2>
              <form onSubmit={handleAddSlide}>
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
      </div>
    </>
  );
}

export default FaqGeral;
