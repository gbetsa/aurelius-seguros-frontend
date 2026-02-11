// src/components/CotacaoDetalhe.jsx
import styles from "./styles.module.css";

function CotacaoDetalhe({ cotacao, onClose }) {
  function formatWhatsAppNumber(rawNumber) {
    return rawNumber
      .replace(/\D/g, "") // Remove tudo que não for dígito
      .replace(/^0+/, ""); // Remove zeros à esquerda, se houver
  }

  if (!cotacao) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button onClick={onClose} className={styles.close}>
          X
        </button>
        <h2>Detalhes da Cotação</h2>
        <p>
          <strong>Nome:</strong> {cotacao.name}
        </p>
        <p>
          <strong>Email:</strong>{" "}
          <a href={"mailto:" + cotacao.email}>{cotacao.email}</a>{" "}
        </p>
        <p>
          <strong>WhatsApp:</strong>{" "}
          <a href={`https://wa.me/${formatWhatsAppNumber(cotacao.whatsapp)}`} target="_blank" rel="noopener noreferrer">
            {cotacao.whatsapp}
          </a>
        </p>
        <p>
          <strong>Serviço:</strong> {cotacao.servico}
        </p>
        <p>
          <strong>Mensagem:</strong> {cotacao.message}
        </p>
        <p>
          <strong>Criado em:</strong>{" "}
          {new Date(cotacao.createdAt).toLocaleString()}
        </p>
      </div>
    </div>
  );
}

export default CotacaoDetalhe;
