import styles from "./styles.module.css";

import Container from "../../container";

import { useContext } from "react";
import { DataContext } from "../../../context/dataContext";

import { useParams, useNavigate } from "react-router-dom";

import ButtonCta from "../../buttonCta";
import Arrow from "../../../assets/arrow-left.svg";
import NotFound from "../../notFound";

function Article() {
  const { data } = useContext(DataContext);
  const { id } = useParams();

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

  const article = data.blogArticles?.find((item) => item.id === id);

  function convertToEmbedUrl(url) {
    if (!url) return "";

    const youtubeRegex =
      /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/;
    const match = url.match(youtubeRegex);
    if (match && match[1]) {
      const videoId = match[1];
      return `https://www.youtube.com/embed/${videoId}?controls=0&modestbranding=1&rel=0`;
    }

    return url;
  }

  if (!article) {
    return <NotFound />;
  }

  const navigate = useNavigate();

  return (
    <div className={styles.articleContainer}>
      <Container>
        <div className={styles.article}>
          <div className={styles.text}>
            <h2>{article.title}</h2>
            <p className={styles.date}>
              Publicado em {resetDate(article.date)}
            </p>

            <div
              className={styles.articleText}
              dangerouslySetInnerHTML={{ __html: article.article }}
            />

            <div>
              <ButtonCta
                icon={<img src={Arrow} alt="Voltar" />}
                text="Voltar para o Blog"
                onClick={() => navigate("/blog")}
              />
            </div>
          </div>
          {article.video ? (
            <div className={styles.img}>
              <div className={styles.videoContainer}>
                <iframe
                  width="100%"
                  height="315"
                  src={convertToEmbedUrl(article.video)}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          ) : (
            <div className={styles.img}>
              <img
                src={`${import.meta.env.VITE_API_URL}${article.image}`}
                alt={article.title}
              />
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}

export default Article;
