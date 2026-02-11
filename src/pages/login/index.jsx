import { useState } from "react";
import styles from "./styles.module.css";
import Logo from "../../assets/logo-colorido.png";

import { auth } from "../../firebase.js";
import { signInWithEmailAndPassword } from "firebase/auth";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      // 🔐 Pega o token do Firebase
      const idToken = await user.getIdToken(true);

      // 🔎 Verifica no backend se o token é válido
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/verificar-token`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${idToken}`,
          },
        }
      );

      if (!response.ok) {
        const { message } = await response.json();
        alert("Acesso negado: " + message);
        return;
      }

      const data = await response.json();
      console.log("Usuário autenticado com sucesso:", data);

      // ✅ Redireciona
      window.location.href = "/admin"; // ou /painel, etc.
    } catch (error) {
      console.error("Erro ao fazer login:", error.message);
      alert("E-mail ou senha incorretos");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <img src={Logo} alt="Logo Aurelius" />
        <div className={styles.form}>
          <form onSubmit={handleSubmit}>
            <div className={styles.group}>
              <label htmlFor="email">E-mail</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className={styles.group}>
              <label htmlFor="password">Senha</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit">Entrar</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
