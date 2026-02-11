import styles from "./styles.module.css";
import { useState, useEffect } from "react";
import { auth } from "../../../../firebase";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";
import "./confirmeAlert.css";

import Trash from "../../../../assets/trash.svg";

function Curriculum({
  curriculums,
  setCurriculums,
  loading,
  setLoading,
  token,
}) {
  const handleDelete = async (id) => {
    confirmAlert({
      title: "Confirmação",
      message: "Tem certeza que deseja deletar esse curriculum?",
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

  function deleteSlide(id) {
    setLoading(true);

    try {
      fetch(`${import.meta.env.VITE_API_URL}/api/trabalhe-conosco/form/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then(() => {
          setCurriculums((prev) => prev.filter((cot) => cot.id !== id));
          setLoading(false);
          toast.success("Curriculum deletada com sucesso!");
        })

        .catch((error) => {
          console.error("Erro ao deletar curriculum:", error);
          setLoading(false);
        });
    } catch (error) {
      console.error("Erro ao deletar curriculum:", error);
      setLoading(false);
    }
  }

  function handleUpdate(curriculum) {
    // Atualiza localmente para abrir modal e alterar cor
    setCurriculums((prev) =>
      prev.map((c) => (c.id === curriculum.id ? { ...c, aberto: true } : c))
    );

    // Pode disparar a chamada à API (sem setLoading para não bloquear UI)
    fetch(
      `${import.meta.env.VITE_API_URL}/api/trabalhe-conosco/form/${
        curriculum.id
      }`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ aberto: true }),
      }
    )
      .then((res) => res.json())
      .catch((error) => {
        console.error("Erro ao atualizar curriculum:", error);
      });
  }

  if (!token) return null;

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h2>Curriculums</h2>

        {loading && <p>Carregando curriculums...</p>}

        {!loading && curriculums.length === 0 && (
          <p>Nenhum curriculum encontrado.</p>
        )}

        {!loading && curriculums.length > 0 && (
          <div className={styles.table}>
            <table>
              <thead className={styles.thead}>
                <tr>
                  <th>Nome</th>
                  <th>Email</th>
                  <th>Telefone</th>
                  <th>Currículo</th>
                  <th>Mensagem</th>
                  <th>Criado em</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {curriculums
                  .slice() // copia o array para não alterar o original
                  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) // do mais recente para o mais antigo
                  .map((curriculum) => (
                    <tr
                      key={curriculum.id}
                      className={`${styles.tr} ${
                        curriculum.aberto ? styles.aberto : styles.fechado
                      }`}
                      onClick={() => {
                        handleUpdate(curriculum);
                      }}
                    >
                      <td className={styles.tdC}>{curriculum.name}</td>
                      <td className={styles.tdC}>
                        <a
                          href={`mailto:${curriculum.email}`}
                          className={styles.emailLink}
                        >
                          {curriculum.email}
                        </a>
                      </td>

                      <td className={styles.tdC}>{curriculum.tel}</td>
                      <td className={styles.tdC}>
                        {curriculum.curriculum ? (
                          <a
                            href={`${import.meta.env.VITE_API_URL}${
                              curriculum.curriculum
                            }`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Visualizar
                          </a>
                        ) : (
                          <p>N/A</p>
                        )}
                      </td>
                      <td className={styles.tdC} title={curriculum.message}>
                        {curriculum.message}
                      </td>
                      <td className={styles.tdC}>
                        {new Date(curriculum.createdAt).toLocaleString()}
                      </td>
                      <td className={styles.tdC}>
                        <img
                          src={Trash}
                          alt="Deletar"
                          className={styles.trash}
                          onClick={(e) => {
                            e.stopPropagation(); // impede o clique na <tr>
                            handleDelete(curriculum.id);
                          }}
                        />
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default Curriculum;
