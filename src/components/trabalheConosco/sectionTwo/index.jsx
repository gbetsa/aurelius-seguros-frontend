import styles from "./styles.module.css";

import Container from "../../container";
import ButtonCta from "../../buttonCta";

import { useContext, useState, useRef } from "react";
import { DataContext } from "../../../context/dataContext";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import LocLogo from "../../../assets/loc-logo.svg";
import TelLogo from "../../../assets/tel-logo.svg";
import MailLogo from "../../../assets/email-logo.svg";
import InstaLogo from "../../../assets/insta-logo.svg";
import FaceLogo from "../../../assets/facebook-logo.svg";
 
import GoogleMapComponent from "../../googleMapComponent/googleMapComponent";

import ReCAPTCHA from "react-google-recaptcha";

function SectionTwo() {
  const { data, contatos, loadingContatos } = useContext(DataContext);
  const [captchaToken, setCaptchaToken] = useState(null);
  const recaptchaRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    tel: "",
    curriculum: null,
    message: "",
  });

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

    setFormData((prev) => ({ ...prev, tel: input }));
  };

  function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);

    if (!captchaToken) {
      toast.error("Por favor, confirme o reCAPTCHA.");
      return;
    }

    const fd = new FormData();
    fd.append("name", formData.name);
    fd.append("email", formData.email);
    fd.append("tel", formData.tel);
    fd.append("message", formData.message);
    fd.append("captchaToken", captchaToken);

    if (formData.curriculum) {
      fd.append("curriculum", formData.curriculum);
    }

    // Enviar para a API usando fetch
    fetch(`${import.meta.env.VITE_API_URL}/api/trabalhe-conosco/form`, {
      method: "POST",
      body: fd,
      // NÃO coloque 'Content-Type' aqui, o browser define automaticamente multipart/form-data com boundary
    })
      .then((res) => res.json())
      .then((data) => {
        if (
          data.message === "Os campos nome, email e telefone são obrigatórios."
        ) {
          toast.error("Os campos nome, email e telefone são obrigatórios.");
        } else if (data.message === "Falha na verificação do captcha.") {
          toast.error("Por favor, confirme o reCAPTCHA.");
        } else {
          toast.success("Currículo enviado com sucesso!");
        }
        setFormData({
          name: "",
          email: "",
          tel: "",
          curriculum: null,
          message: "",
        });

        setCaptchaToken(null); // limpa o token do captcha
        recaptchaRef.current?.reset();
        setLoading(false);
      })
      .catch((err) => {
        toast.error("Erro ao enviar o currículo. Por favor, tente novamente.");
        console.error(err);
        setLoading(false);
      });
  }

  return (
    <div className={styles.sectionTwo}>
      <Container>
        <div className={styles.container}>
          <div className={styles.content}>
            <GoogleMapComponent endereco={contatos[0].location} />
            <div className={styles.info}>
              <h2>Onde Estamos</h2>

              <div className={styles.groupInfo}>
                <img src={LocLogo} alt="Localização" />
                {loadingContatos ? (
                  "Carregando..."
                ) : (
                  <p>{contatos[0].location}</p>
                )}
              </div>

              <div className={styles.phone}>
                <div className={styles.groupInfo}>
                  <img src={TelLogo} alt="Telefone" />
                  {loadingContatos ? (
                    "Carregando..."
                  ) : (
                    <>
                      <a href={`tel:${contatos[0].tel.replace(/\D/g, "")}`}>
                        {contatos[0].tel}
                      </a>
                      <p>/</p>
                      <a
                        href={`https://wa.me/${contatos[0].whatsapp.replace(
                          /\D/g,
                          ""
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {contatos[0].whatsapp}
                      </a>
                    </>
                  )}
                </div>
              </div>

              <div className={styles.groupInfo}>
                <img src={MailLogo} alt="Email" />
                {loadingContatos ? (
                  "Carregando..."
                ) : (
                  <a href={`mailto:${contatos[0].email}`}>
                    {contatos[0].email}
                  </a>
                )}
              </div>

              <div className={styles.groupInfo}>
                <img src={FaceLogo} alt="Facebook" />
                {loadingContatos ? (
                  "Carregando..."
                ) : (
                  <a
                    href={contatos[0].facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {contatos[0].facebook
                      .replace(/^https?:\/\/(www\.)?facebook\.com\//, "")
                      .replace(/\/$/, "")}
                  </a>
                )}
              </div>

              <div className={styles.groupInfo}>
                <img src={InstaLogo} alt="Instagram" />
                {loadingContatos ? (
                  "Carregando..."
                ) : (
                  <a
                    href={contatos[0].instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @
                    {contatos[0].instagram
                      .replace(/^https?:\/\/(www\.)?instagram\.com\//, "")
                      .replace(/\/$/, "")}
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className={styles.form}>
            {loading ? (
              <div className={styles.loader}></div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3>Envie Seu Curriculo</h3>
                <div className={styles.group}>
                  <label htmlFor="name">Nome Completo *</label>
                  <input
                    type="text"
                    id="name"
                    placeholder="Digite seu nome"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>

                <div className={styles.group}>
                  <label htmlFor="email">E-mail *</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="Digite seu e-mail"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                  />
                </div>

                <div className={styles.group}>
                  <label htmlFor="tel">Telefone *</label>
                  <input
                    type="tel"
                    id="tel"
                    placeholder="Digite seu telefone"
                    value={formData.tel}
                    onChange={handleTelefoneChange}
                    minLength="16"
                    maxLength="16"
                    required
                  />
                </div>

                <div className={styles.group}>
                  <label htmlFor="file">
                    Anexar Curriculo (.pdf, .doc, .docx) (opcional)
                  </label>
                  <input
                    type="file"
                    id="file"
                    accept=".pdf, .doc, .docx"
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        curriculum: e.target.files[0],
                      })
                    }
                  />
                </div>

                <div className={styles.group}>
                  <label htmlFor="message">Deixe uma Mensagem (opcional)</label>
                  <textarea
                    id="message"
                    placeholder="Digite sua mensagem"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />
                </div>

                <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
                  onChange={(token) => setCaptchaToken(token)}
                />

                <div>
                  <ButtonCta text="Enviar Currículo" type="submit" />
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default SectionTwo;
