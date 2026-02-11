import styles from "./styles.module.css";

function Err() {
  return (
    <div className={styles.container}>
      <h1>Erro ao carregar dados 😕</h1>
      <p>Não foi possível conectar com o servidor. Por favor, tente novamente mais tarde.</p>
    </div>
  );
}

export default Err;
