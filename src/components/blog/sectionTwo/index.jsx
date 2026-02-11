import styles from "./styles.module.css";

import Container from "../../container";

import { useContext, useState } from "react";
import { DataContext } from "../../../context/dataContext";
import { Link, useNavigate } from "react-router-dom";

import Arrow from "../../../assets/arrow-down.svg";

function SectionTwo() {
  const { data } = useContext(DataContext);
  const articlesPerPage = 3;
  const [currentPage, setCurrentPage] = useState(0);

  const totalPages = Math.ceil(data.blogArticles.length / articlesPerPage);

  function resetDate(date) {
    let [day, month, year] = date.split("/");

    if (day.startsWith("0")) day = day.slice(1);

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

    month = months[parseInt(month) - 1];
    return `${day} de ${month} de ${year}`;
  }

  const paginatedArticles = data.blogArticles.slice(
    currentPage * articlesPerPage,
    currentPage * articlesPerPage + articlesPerPage
  );

  function handlePrev() {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
    scrollToTop();
  }

  function handleNext() {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
    scrollToTop();
  }

  function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

  const navigate = useNavigate();

  return (
    <div className={styles.sectionTwo}>
      <Container>
        <div className={styles.cards}>
          {paginatedArticles.map((item, index) => (
            <div
              className={styles.card}
              key={index}
              onClick={() => navigate(`/blog/${item.id}`)}
            >
              <div className={styles.text}>
                <h3>{item.title}</h3>
                <p className={styles.date}>
                  Publicado em {resetDate(item.date)}
                </p>
                <p>{item.description}</p>
                <Link to={`/blog/${item.id}`}>Leia mais</Link>
              </div>
              <img src={`${import.meta.env.VITE_API_URL}${item.image}`} alt={`Slide ${index + 1}`} />
            </div>
          ))}
        </div>

        {/* Paginação com botões */}
        <div className={styles.pagination}>
          <button
            className={styles.navButton}
            onClick={handlePrev}
            disabled={currentPage === 0}
          >
            <img
              className={styles.arrowLeft}
              src={Arrow}
              alt="Seta para esquerda"
            />
          </button>

          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentPage(index);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`${styles.pageButton} ${
                currentPage === index ? styles.active : ""
              }`}
            />
          ))}

          <button
            className={styles.navButton}
            onClick={handleNext}
            disabled={currentPage === totalPages - 1}
          >
            <img
              className={styles.arrowRight}
              src={Arrow}
              alt="Seta para direita"
            />
          </button>
        </div>
      </Container>
    </div>
  );
}

export default SectionTwo;
