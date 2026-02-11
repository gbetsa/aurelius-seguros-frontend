import styles from "./styles.module.css";
import { useEffect, useState, useContext } from "react";
import { DataContext } from "../../../../../context/dataContext";
import { auth } from "../../../../../firebase";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Banner() {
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
    if (data?.seguradoras.seguradorasSectionOne) {
      setItem({
        ...data.seguradoras.seguradorasSectionOne[0],
        previewImage: `${import.meta.env.VITE_API_URL}${data.seguradoras.seguradorasSectionOne[0].image}`,
        imageFile: null,
      });
    }
  }, [data]);

  const handleChange = (field, value) => {
    setItem((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageChange = (file) => {
    setItem((prev) => ({
      ...prev,
      imageFile: file,
      previewImage: URL.createObjectURL(file),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", item.title);
    formData.append("description", item.description);
    if (item.imageFile) {
      formData.append("image", item.imageFile);
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/seguradoras/section-one`,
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

      toast.success("Banner atualizado com sucesso!");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao salvar o banner.");
    }
  };

  if (!item) return <div>Carregando...</div>;

  return (
    <div className={styles.banner}>
      <div className={styles.container}>
        <img src={item.previewImage} alt="Banner" />
        <div className={styles.text}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
        <div className={styles.overlay_1}></div>
      </div>

      <div className={styles.form}>
        <form onSubmit={handleSubmit}>
          <h4>Editar Informações</h4>
          <div className={styles.group}>
            <label htmlFor="title">Título</label>
            <input
              value={item.title}
              onChange={(e) => handleChange("title", e.target.value)}
              id="title"
              required
            />
          </div>
          <div className={styles.group}>
            <label htmlFor="description">Descrição</label>
            <input
              value={item.description}
              onChange={(e) => handleChange("description", e.target.value)}
              id="description"
              required
            />
          </div>
          <div className={styles.group}>
            <label htmlFor="image">Imagem</label>
            <input
              type="file"
              accept="image/*"
              id="image"
              onChange={(e) => handleImageChange(e.target.files[0])}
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

export default Banner;
