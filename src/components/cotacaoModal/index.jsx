import Modal from "react-modal";
import styles from "./styles.module.css";

import ButtonCta from "../buttonCta";

import { useContext, useState, useEffect, useRef } from "react";
import { DataContext } from "../../context/dataContext";

Modal.setAppElement("#root");

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import ReCAPTCHA from "react-google-recaptcha";

function CotacaoModal({
  isOpen,
  onRequestClose,
  selectedService,
  setSelectedService,
}) {
  const { data } = useContext(DataContext);
  const [captchaToken, setCaptchaToken] = useState(null);
  const recaptchaRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const allItems = [...(data.seguros || []), ...(data.consorcios || [])];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    whatsapp: "",
    servico: selectedService || "",
    message: "",
  });

  const [status, setStatus] = useState("pending");

  useEffect(() => {
    if (typeof selectedService === "string" && selectedService.trim() !== "") {
      setFormData((prev) => ({ ...prev, servico: selectedService }));
    } else {
      setFormData((prev) => ({ ...prev, servico: "" }));
    }
  }, [selectedService]);

  const handleTelefoneChange = (e) => {
    let input = e.target.value.replace(/\D/g, ""); // Remove tudo que não for número

    // Limita o número a no máximo 11 dígitos (DDD + número)
    if (input.length > 11) input = input.slice(0, 11);

    // Aplica a máscara (XX) X XXXX-XXXX
    if (input.length === 11) {
      input = input.replace(/^(\d{2})(\d{1})(\d{4})(\d{4})$/, "($1) $2 $3-$4");
    } else if (input.length === 10) {
      input = input.replace(/^(\d{2})(\d{1})(\d{4})(\d{3})$/, "($1) $2 $3-$4");
    } else if (input.length === 9) {
      input = input.replace(/^(\d{2})(\d{1})(\d{4})(\d{2})$/, "($1) $2 $3-$4");
    } else if (input.length === 8) {
      input = input.replace(/^(\d{2})(\d{1})(\d{4})(\d{1})$/, "($1) $2 $3-$4");
    } else if (input.length === 7) {
      input = input.replace(/^(\d{2})(\d{1})(\d{4})$/, "($1) $2 $3");
    } else if (input.length === 6) {
      input = input.replace(/^(\d{2})(\d{1})(\d{3})$/, "($1) $2 $3");
    } else if (input.length === 5) {
      input = input.replace(/^(\d{2})(\d{1})(\d{2})$/, "($1) $2 $3");
    } else if (input.length === 4) {
      input = input.replace(/^(\d{2})(\d{1})(\d{1})$/, "($1) $2 $3");
    } else {
      input = input.replace(/^(\d{2})(\d{1})$/, "($1) $2");
    }

    setFormData((prev) => ({ ...prev, whatsapp: input }));
  };

  //   função para não atualizar a pagina no envio do formulário
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!captchaToken) {
      toast.error("Por favor, confirme o reCAPTCHA.");
      return;
    }

    const result = await submitForm({ ...formData, captchaToken });
    if (result === "success") {
      setTimeout(() => {
        onRequestClose();
      }, 500);
    }
  };

  const submitForm = async (dataToSend) => {
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/cotacao`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataToSend),
      });

      setLoading(false);

      if (res.ok) {
        toast.success("Cotação enviada com sucesso!");
        setStatus("success");
        setSelectedService("");
        return "success";
      } else {
        toast.error("Erro ao enviar a cotação. Por favor, tente novamente.");
        setStatus("error");
        return "error";
      }
    } catch (err) {
      toast.error("Erro ao enviar a cotação. Por favor, tente novamente.");
      setSelectedService("");
      setStatus("error");
      setLoading(false);
      return "error";
    }
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        onRequestClose={onRequestClose}
        className={styles.modalContent} // classe para o container do modal
        overlayClassName={styles.modalOverlay} // classe para o overlay
        contentLabel="Solicite sua Cotação"
      >
        <button
          onClick={onRequestClose}
          style={{
            float: "right",
            fontSize: "1.2rem",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          &times;
        </button>
        <h2>Solicite sua Cotação</h2>
        {loading ? (
          <div className={styles.containerLoader}>
            <div className={styles.loader}></div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className={styles.group}>
              <label htmlFor="name">Nome Completo *</label>
              <input
                type="text"
                placeholder="Digite seu nome completo"
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                required
              />
            </div>

            <div className={styles.group}>
              <label htmlFor="email">E-mail *</label>
              <input
                type="email"
                placeholder="Digite seu e-mail"
                id="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, email: e.target.value }))
                }
                required
              />
            </div>

            <div className={styles.group}>
              <label htmlFor="whatsapp">Whatsapp *</label>
              <input
                type="text"
                placeholder="Digite seu Whatsapp"
                id="whatsapp"
                value={formData.whatsapp}
                onChange={handleTelefoneChange}
                minLength={16}
                maxLength={16}
                required
              />
            </div>

            <div className={styles.group}>
              <label htmlFor="service">Serviço *</label>
              <select
                id="service"
                value={formData.servico}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, servico: e.target.value }))
                }
                required
              >
                <option disabled value="">
                  Selecione um Serviço
                </option>
                {allItems.map((item, index) => (
                  <option key={`${item.title}-${index}`} value={item.title}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.groupTextArea}>
              <label htmlFor="message">Mensagem (opcional)</label>
              <textarea
                placeholder="Digite sua mensagem"
                id="message"
                value={formData.message}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, message: e.target.value }))
                }
              />
            </div>
            <div className={styles.groupCaptcha}>
              <ReCAPTCHA
                className={styles.recaptcha}
                ref={recaptchaRef}
                sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
                onChange={(token) => setCaptchaToken(token)}
              />
              <div>
                <ButtonCta text="Enviar Cotação" type="submit" />
              </div>
            </div>
          </form>
        )}
      </Modal>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default CotacaoModal;
