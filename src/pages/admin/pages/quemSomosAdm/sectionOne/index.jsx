import styles from "./styles.module.css";
import { useEffect, useState, useContext } from "react";
import { DataContext } from "../../../../../context/dataContext";
import { auth } from "../../../../../firebase";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function SectionOne() {
  const { data } = useContext(DataContext);
  const [token, setToken] = useState(null);
  const [item, setItem] = useState(null);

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
    if (data?.quemSomos.quemSomosSectionTwo) {
      setItem({
        ...data.quemSomos.quemSomosSectionTwo,
      });
    }
  }, [data]);

  const handleChange = (field, value) => {
    setItem((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch(
      `${import.meta.env.VITE_API_URL}/api/quem-somos/section-two`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title: item.title }),
      }
    );

    if (res.status === 401 || res.status === 403) {
      toast.error("Sessão expirada. Faça login novamente.");
      await auth.signOut();
      window.location.href = "/login";
      return;
    }

    if (!res.ok) throw new Error("Erro ao atualizar");

    toast.success("Banner atualizado com sucesso!");
  } catch (err) {
    console.error(err);
    toast.error("Erro ao salvar o banner.");
  }
};


  if (!item) return <div>Carregando...</div>;

  return (
    <div className={styles.container}>
      <div className={styles.text}>
        <h3>{item.title}</h3>
      </div>

      <div className={styles.form}>
        <form onSubmit={handleSubmit}>
          <h4>Editar Informações</h4>
          <div className={styles.group}>
            <label htmlFor="title">Título</label>
            <textarea
              value={item.title}
              onChange={(e) => handleChange("title", e.target.value)}
              id="title"
              required
            />
          </div>
          <div className={styles.buttons}>
            <button type="submit" className={styles.save}>
              Salvar
            </button>
          </div>
        </form>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default SectionOne;
