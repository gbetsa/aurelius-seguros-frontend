import styles from "./styles.module.css";

function ButtonCta(props) {
  return (
    <button style={props.style} className={styles.buttonCta} onClick={props.onClick} type={props.type}>
      {props.icon}
      {props.text}
    </button>
  );
}

export default ButtonCta;
