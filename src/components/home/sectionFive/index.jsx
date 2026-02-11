import styles from "./styles.module.css";
import Container from "../../container";

import { Link, useNavigate } from "react-router-dom";
import ButtonCta from "../../buttonCta";

import { useContext } from "react";
import { DataContext } from "../../../context/dataContext";

function SectionFive() {
  const { data } = useContext(DataContext);

  function resetDate(date) {
    let [day, month, year] = date.split("/");

    if (day.startsWith("0")) {
      day = day.slice(1);
    }

    const months = [
      "janeiro",
      "fevereiro",
      "março",
      "abril",
      "maio",
      "junho",
      "julho",
      "agosto",
      "setembro",
      "outubro",
      "novembro",
      "dezembro",
    ];

    month = months[month - 1];

    return `${day} de ${month} de ${year}`;
  }

  const navigate = useNavigate();

  return (
    <Container>
      <div className={styles.sectionFive}>
        <h2>Blog & Notícias</h2>
        <div className={styles.cards}>
          {data.blogArticles.slice(0, 3).map((item, index) => (
            <div className={styles.card} key={index} onClick={() => navigate(`/blog/${item.id}`)}>
              <img src={`${import.meta.env.VITE_API_URL}${item.image}`} alt={item.title} />
              <div className={styles.text}>
                <h3>{item.title}</h3>
                <p className={styles.date}>
                  Publicado em {resetDate(item.date)}
                </p>
                <p>{item.description}</p>
                <Link to={`/blog/${item.id}`}>Leia mais</Link>
              </div>
            </div>
          ))}
        </div>
        <div>
          <ButtonCta text="Veja Mais Notícias" onClick={() => navigate("/blog")} />
        </div>
      </div>
    </Container>
  );
}

export default SectionFive;
