import styles from "./styles.module.css";
import { useEffect, useState } from "react";

import { auth } from "../../../../firebase";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ContatosAdm() {
  const [contatos, setContatos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState(null);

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

  useEffect(() => {
    setLoading(true);
    fetch(`${import.meta.env.VITE_API_URL}/api/contatos`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setContatos(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erro ao carregar os dados:", err);
        setLoading(false);
      });
  }, []);

  const handleChange = (index, field, value) => {
    const novosContatos = [...contatos];
    novosContatos[index][field] = value;
    setContatos(novosContatos);
  };

  const handleTelefoneChange = (e, index) => {
    let input = e.target.value.replace(/\D/g, ""); // Remove não dígitos

    if (input.length > 10) input = input.slice(0, 10);

    let formatted = "";

    if (input.length > 0) {
      formatted += "(" + input.substring(0, 2);
    }
    if (input.length >= 3) {
      formatted += ") " + input.substring(2, 6);
    }
    if (input.length >= 7) {
      formatted += "-" + input.substring(6, 10);
    } else if (input.length > 6) {
      formatted += input.substring(6);
    }

    const novosContatos = [...contatos];
    novosContatos[index].tel = formatted;
    setContatos(novosContatos);
  };

  const handleWhatsappChange = (e, index) => {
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

    const novosContatos = [...contatos];
    novosContatos[index].whatsapp = input;
    setContatos(novosContatos);
  };

  const handleSubmit = (e, index) => {
    e.preventDefault();
    const contato = contatos[index];

    fetch(`${import.meta.env.VITE_API_URL}/api/contatos`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(contato),
    })
      .then((res) => res.json())
      .then((data) => {
        toast.success("Contatos atualizados com sucesso!");
      })
      .catch((err) => {
        console.error("Erro ao atualizar contato:", err);
        toast.error("Erro ao atualizar contato.");
      });
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h2>Contatos</h2>
        <div className={styles.form}>
          {loading ? (
            <p>Carregando...</p>
          ) : (
            contatos.map((contato, index) => (
              <form key={contato._id} onSubmit={(e) => handleSubmit(e, index)}>
                <div className={styles.formGroup}>
                  <label htmlFor={`location-${index}`}>Localização</label>
                  <input
                    type="text"
                    id={`location-${index}`}
                    name="location"
                    value={contato.location}
                    onChange={(e) =>
                      handleChange(index, "location", e.target.value)
                    }
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor={`tel-${index}`}>Telefone</label>
                  <input
                    type="tel"
                    id={`tel-${index}`}
                    name="tel"
                    value={contato.tel}
                    onChange={(e) => handleTelefoneChange(e, index)}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor={`whatsapp-${index}`}>WhatsApp</label>
                  <input
                    type="tel"
                    id={`whatsapp-${index}`}
                    name="whatsapp"
                    value={contato.whatsapp}
                    onChange={(e) => handleWhatsappChange(e, index)}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor={`email-${index}`}>E-mail</label>
                  <input
                    type="email"
                    id={`email-${index}`}
                    name="email"
                    value={contato.email}
                    onChange={(e) =>
                      handleChange(index, "email", e.target.value)
                    }
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor={`instagram-${index}`}>Instagram (link)</label>
                  <input
                    type="text"
                    id={`instagram-${index}`}
                    name="instagram"
                    value={contato.instagram}
                    onChange={(e) =>
                      handleChange(index, "instagram", e.target.value)
                    }
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor={`facebook-${index}`}>Facebook (link)</label>
                  <input
                    type="text"
                    id={`facebook-${index}`}
                    name="facebook"
                    value={contato.facebook}
                    onChange={(e) =>
                      handleChange(index, "facebook", e.target.value)
                    }
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor={`youtube-${index}`}>Youtube (link)</label>
                  <input
                    type="text"
                    id={`youtube-${index}`}
                    name="youtube"                  
                    value={contato.youtube}
                    onChange={(e) =>
                      handleChange(index, "youtube", e.target.value)
                    }
                  />
                </div>
                <div className={styles.button}>
                  <button type="submit">Salvar</button>
                </div>
              </form>
            ))
          )}
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default ContatosAdm;
