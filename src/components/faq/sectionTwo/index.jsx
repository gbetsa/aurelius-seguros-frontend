import styles from "./styles.module.css";
import Container from "../../container";
import { useContext, useState, useEffect } from "react";
import { DataContext } from "../../../context/dataContext";
import Arrow from "../../../assets/arrow-down.svg";

import { useLocation } from "react-router-dom";

function SectionTwo() {
  const { data } = useContext(DataContext);
  const location = useLocation();
  const initialSelected = location.state?.selected || "gerais";
  const [selectedItem, setSelectedItem] = useState(initialSelected);

  const [openIndex, setOpenIndex] = useState(null);

  const allItems = [...(data.seguros || []), ...(data.consorcios || [])];

  const toggle = (itemIndex, faqIndex) => {
    const uniqueKey = `${itemIndex}-${faqIndex}`;
    setOpenIndex(openIndex === uniqueKey ? null : uniqueKey);
  };

  const getFaqs = () => {
    if (selectedItem === "gerais") {
      return (data.faq.faqGeral || []).map((faq, faqIndex) => ({
        ...faq,
        itemIndex: "gerais",
        faqIndex,
      }));
    } else {
      const itemIndex = allItems.findIndex((i) => i.title === selectedItem);
      const item = allItems[itemIndex];
      return (item?.faq || []).map((faq, faqIndex) => ({
        ...faq,
        itemIndex,
        faqIndex,
      }));
    }
  };

  const faqs = getFaqs();

  useEffect(() => {
  window.history.replaceState({}, document.title);
}, []);


  return (
    <div className={styles.sectionTwo}>
      <Container>
        <div className={styles.container}>
          <div className={styles.filter}>
            <button
              className={`${styles.btn} ${
                selectedItem === "gerais" ? styles.active : ""
              }`}
              onClick={() => setSelectedItem("gerais")}
            >
              Dúvidas Gerais
            </button>

            {allItems.map((item, index) => (
              <button
                className={`${styles.btn} ${
                  selectedItem === item.title ? styles.active : ""
                }`}
                key={index}
                onClick={() => setSelectedItem(item.title)}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div className={styles.faq}>
            {faqs.length > 0 ? (
              faqs.map((faq) => {
                const key = `${faq.itemIndex}-${faq.faqIndex}`;
                return (
                  <div key={key} className={styles.accordionItem}>
                    <button
                      className={styles.accordionHeader}
                      onClick={() => toggle(faq.itemIndex, faq.faqIndex)}
                    >
                      {faq.question}
                      <div className={styles.arrow}>
                        <img
                          src={Arrow}
                          alt="seta"
                          className={`${styles.arrowIcon} ${
                            openIndex === key ? styles.open : ""
                          }`}
                        />
                      </div>
                    </button>
                    {openIndex === key && (
                      <div className={styles.accordionContent}>
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <p>Nenhuma pergunta encontrada.</p>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}

export default SectionTwo;
