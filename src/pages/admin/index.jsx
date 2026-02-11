import styles from "./styles.module.css";
import { useState, useEffect } from "react";

import Menu from "./menu/index";
import HomeAdm from "./pages/homeAdm/index";
import SegurosAdm from "./pages/segurosAdm/index";
import ConsorciosAdm from "./pages/consorciosAdm/index";
import BlogAdm from "./pages/blogAdm/index";
import TrabalheConoscoAdm from "./pages/trabalheConoscoAdm/index.jsx";
import QuemSomosAdm from "./pages/quemSomosAdm/index.jsx";
import FaqAdm from "./pages/faqAdm/index.jsx";
import SeguradorasAdm from "./pages/seguradorasAdm/index.jsx";
import ContatosAdm from "./pages/contatosAdm/index.jsx";

import Message from "./pages/message/index.jsx";
import Curriculum from "./pages/curriculum/index.jsx";

import { auth } from "../../firebase.js";

function Admin() {
  const [currentPage, setCurrentPage] = useState(null);
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);
  const [cotacoes, setCotacoes] = useState([]);
  const [curriculums, setCurriculums] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchToken() {
      if (auth.currentUser) {
        const idToken = await auth.currentUser.getIdToken(true);
        setToken(idToken);
      }
    }
    fetchToken();

    async function verificarRole() {
      if (auth.currentUser) {
        const idTokenResult = await auth.currentUser.getIdTokenResult(true);
        const role = idTokenResult.claims.role || "user";
        setRole(role);

        // Define a página inicial com base na role
        setCurrentPage(role === "admin" ? "Home" : "Blog");
      }
    }

    verificarRole();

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
    if (!token || role !== "admin") return;

    const fetchCotacoes = () => {
      setLoading(true);
      fetch(`${import.meta.env.VITE_API_URL}/api/cotacao`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then((json) => {
          setCotacoes(json.cotacoes || []);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Erro ao buscar cotações:", error);
          setLoading(false);
        });
    };

    // Executa uma vez ao montar
    fetchCotacoes();

    // Atualiza a cada 1 minuto
    const interval = setInterval(fetchCotacoes, 60 * 1000);

    return () => clearInterval(interval); // limpa o intervalo ao desmontar
  }, [token, role]);

  useEffect(() => {
    if (!token || role !== "admin") return;

    const fetchCurriculums = () => {
      setLoading(true);
      fetch(`${import.meta.env.VITE_API_URL}/api/trabalhe-conosco/form`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then((json) => {
          setCurriculums(json.trabalheConoscoForm || []);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Erro ao buscar currículos:", error);
          setLoading(false);
        });
    };

    // Executa uma vez ao montar
    fetchCurriculums();

    // Atualiza a cada 1 minuto
    const interval = setInterval(fetchCurriculums, 60 * 1000);

    return () => clearInterval(interval);
  }, [token, role]);

  const allowedPagesByRole = {
    admin: [
      "Home",
      "Seguros",
      "Consorcios",
      "Blog",
      "Trabalhe Conosco",
      "Quem Somos",
      "FAQ",
      "Seguradoras",
      "Mensagens",
      "Curriculum",
      "Contatos",
    ],
    user: ["Blog"],
  };

  const renderPage = () => {
    if (!allowedPagesByRole[role]?.includes(currentPage)) {
      return <div>Acesso negado ou página não autorizada.</div>;
    }

    switch (currentPage) {
      case "Home":
        return <HomeAdm />;
      case "Seguros":
        return <SegurosAdm />;
      case "Consorcios":
        return <ConsorciosAdm />;
      case "Blog":
        return <BlogAdm role={role} />;
      case "Trabalhe Conosco":
        return <TrabalheConoscoAdm />;
      case "Quem Somos":
        return <QuemSomosAdm />;
      case "FAQ":
        return <FaqAdm />;
      case "Seguradoras":
        return <SeguradorasAdm />;
      case "Mensagens":
        return (
          <Message
            cotacoes={cotacoes}
            setCotacoes={setCotacoes}
            loading={loading}
            setLoading={setLoading}
            token={token}
          />
        );
      case "Curriculum":
        return (
          <Curriculum
            curriculums={curriculums}
            setCurriculums={setCurriculums}
            loading={loading}
            setLoading={setLoading}
            token={token}
          />
        );
      case "Contatos":
        return <ContatosAdm />;
      default:
        return <div>Selecione uma opção</div>;
    }
  };

  if (!token || !currentPage) {
    return <div>Carregando...</div>;
  }

  return (
    <>
      <div className={styles.container}>
        <Menu
          onSelect={setCurrentPage}
          currentPage={currentPage}
          cotacoes={cotacoes}
          curriculums={curriculums}
          role={role}
        />
        <div className={styles.content}>{renderPage()}</div>
      </div>
    </>
  );
}

export default Admin;
