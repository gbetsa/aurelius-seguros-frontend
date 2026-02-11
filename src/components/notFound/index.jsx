import styles from "./styles.module.css";

function NotFound() {
  return (
    <div className={styles.container}>
      <h1>404</h1>
      <p>Página não encontrada</p>
      <a href="/" className={styles.button}>Voltar para a Home</a>
    </div>
  );
}

export default NotFound;
