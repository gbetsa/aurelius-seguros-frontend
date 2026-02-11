import styles from "./styles.module.css";
import { useState, useEffect } from "react";
import { auth } from "../../../../firebase";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";
import "./confirmeAlert.css";

import Trash from "../../../../assets/trash.svg";

import CotacaoDetalhe from "./cotacaoDetalhe.jsx";

function Message({ cotacoes, setCotacoes, loading, setLoading, token }) {
  const [selectedCotacao, setSelectedCotacao] = useState(null);
  function formatWhatsAppNumber(rawNumber) {
    return rawNumber
      .replace(/\D/g, "") // Remove tudo que não for dígito
      .replace(/^0+/, ""); // Remove zeros à esquerda, se houver
  }

  const handleDelete = async (id) => {
    confirmAlert({
      title: "Confirmação",
      message: "Tem certeza que deseja deletar essa cotação?",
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
      fetch(`${import.meta.env.VITE_API_URL}/api/cotacao/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then(() => {
          setCotacoes((prev) => prev.filter((cot) => cot.id !== id));
          setLoading(false);
          toast.success("Cotação deletada com sucesso!");
        })

        .catch((error) => {
          console.error("Erro ao deletar cotação:", error);
          setLoading(false);
        });
    } catch (error) {
      console.error("Erro ao deletar cotação:", error);
      setLoading(false);
    }
  }

  function handleUpdate(cotacao) {
    // Atualiza localmente para abrir modal e alterar cor
    setCotacoes((prev) =>
      prev.map((c) => (c.id === cotacao.id ? { ...c, aberto: true } : c))
    );

    // Pode disparar a chamada à API (sem setLoading para não bloquear UI)
    fetch(`${import.meta.env.VITE_API_URL}/api/cotacao/${cotacao.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ aberto: true }),
    })
      .then((res) => res.json())
      .catch((error) => {
        console.error("Erro ao atualizar cotação:", error);
      });
  }

  if (!token) return null;

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h2>Cotações</h2>

        {loading && <p>Carregando cotações...</p>}

        {!loading && cotacoes.length === 0 && (
          <p>Nenhuma cotação encontrada.</p>
        )}

        {!loading && cotacoes.length > 0 && (
          <div className={styles.table}>
            <table>
              <thead className={styles.thead}>
                <tr>
                  <th>Nome</th>
                  <th>Email</th>
                  <th>WhatsApp</th>
                  <th>Serviço</th>
                  <th>Mensagem</th>
                  <th>Criado em</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {cotacoes
                  .slice() // copia o array para não alterar o original
                  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) // do mais recente para o mais antigo
                  .map((cotacao) => (
                    <tr
                      key={cotacao.id}
                      className={`${styles.tr} ${
                        cotacao.aberto ? styles.aberto : styles.fechado
                      }`}
                      onClick={() => {
                        setSelectedCotacao(cotacao);
                        handleUpdate(cotacao);
                      }}
                    >
                      <td>{cotacao.name}</td>
                      <td>
                        <a
                          href={`mailto:${cotacao.email}`}
                          className={styles.emailLink}
                        >
                          {cotacao.email}
                        </a>
                      </td>

                      <td>
                        <a
                          href={`https://wa.me/55${formatWhatsAppNumber(
                            cotacao.whatsapp
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {cotacao.whatsapp}
                        </a>
                      </td>
                      <td>{cotacao.servico}</td>
                      <td title={cotacao.message}>{cotacao.message}</td>
                      <td>{new Date(cotacao.createdAt).toLocaleString()}</td>
                      <td>
                        <img
                          src={Trash}
                          alt="Deletar"
                          className={styles.trash}
                          onClick={(e) => {
                            e.stopPropagation(); // impede o clique na <tr>
                            handleDelete(cotacao.id);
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
      {selectedCotacao && (
        <CotacaoDetalhe
          cotacao={selectedCotacao}
          onClose={() => setSelectedCotacao(null)}
        />
      )}
    </div>
  );
}

export default Message;
