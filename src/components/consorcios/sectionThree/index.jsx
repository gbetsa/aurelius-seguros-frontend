import styles from "./styles.module.css";

import Container from "../../container";
import ButtonCta from "../../buttonCta";

import Arrow from "../../../assets/arrow-down.svg";

import { useContext, useState, useEffect } from "react";
import { DataContext } from "../../../context/dataContext";
import { useModal } from "../../../context/modalContext";

import { Link, useLocation } from "react-router-dom";

function SectionThree() {
  const { data } = useContext(DataContext);
  const { openModal } = useModal();

  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (itemIndex, infoIndex) => {
    const uniqueKey = `${itemIndex}-${infoIndex}`;
    setOpenIndex(openIndex === uniqueKey ? null : uniqueKey);
  };

  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const element = document.getElementById(id);

      if (element) {
        setTimeout(() => {
          const yOffset = -100; // margem desejada (100px acima)
          const y =
            element.getBoundingClientRect().top + window.pageYOffset + yOffset;

          window.scrollTo({
            top: y,
            behavior: "smooth",
          });
        }, 100); // pequeno delay para garantir que o DOM foi montado
      }
    }
  }, [location]);

  return (
    <div className={styles.sectionThree}>
      <Container>
        {data.consorcios.map((item, index) => (
          <div
            className={`${styles.container} ${
              index % 2 !== 0 ? styles.reverse : ""
            }`}
            key={item.id}
            id={item.id}
          >
            <div className={styles.text}>
              <h3>
                {item.title.startsWith("Consórcios de")
                  ? "Consórcios de "
                  : item.title.startsWith("Consórcios")
                  ? "Consórcios "
                  : ""}
                <span>
                  {item.title.startsWith("Consórcios de")
                    ? item.title.replace("Consórcios de ", "")
                    : item.title.startsWith("Consórcios")
                    ? item.title.replace("Consórcios ", "")
                    : item.title}
                </span>
              </h3>

              {item.info.map((info, infoIndex) => (
                <div key={infoIndex} className={styles.accordionItem}>
                  <button
                    className={styles.accordionHeader}
                    onClick={() => toggle(index, infoIndex)}
                  >
                    {info.title}
                    <div className={styles.arrow}>
                      <img
                        src={Arrow}
                        alt="seta"
                        className={`${styles.arrowIcon} ${
                          openIndex === `${index}-${infoIndex}`
                            ? styles.open
                            : ""
                        }`}
                      />
                    </div>
                  </button>

                  {openIndex === `${index}-${infoIndex}` && (
                    <div className={styles.accordionContent}>
                      <p>{info.description}</p>
                    </div>
                  )}
                </div>
              ))}
              <Link
                to="/faq"
                state={{ selected: item.title }}
                className={styles.faqLink}
              >
                Perguntas Frequentes
              </Link>
              <div>
                <ButtonCta
                  text="Solicite Uma Cotação"
                  onClick={() => openModal(item.title)}
                  // passa o nome do serviço clicado
                />
              </div>
            </div>
            <div className={styles.image}>
              <img src={`${import.meta.env.VITE_API_URL}${item.image}`} alt={`Slide ${index + 1}`} />
            </div>
          </div>
        ))}
      </Container>
    </div>
  );
}

export default SectionThree;
