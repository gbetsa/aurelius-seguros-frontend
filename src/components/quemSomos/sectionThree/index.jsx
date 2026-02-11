import styles from "./styles.module.css"

import Container from "../../container"

import { useContext } from "react"
import { DataContext } from "../../../context/dataContext"

function SectionThree() {
    const { data } = useContext(DataContext);
    return (
        <div className={styles.sectionThree}>
           <Container>
                <div className={styles.container}>
                   <h2>Nosso <span>Diferencial</span></h2> 
                   <div className={styles.cards}>
                    {
                        data.quemSomos.quemSomosSectionThree.map((card, index) => (
                            <div className={styles.card + " " + styles["card" + index]} key={index}>
                                <div className={styles.img}>
                                    <img src={`${import.meta.env.VITE_API_URL}${card.icon}`} alt={card.title} />
                                </div>
                                <div className={styles.text}>
                                    <h3>{card.title}</h3>
                                    <p>{card.description}</p>
                                </div>
                            </div>
                        ))
                    }

                   </div>
                </div>
           </Container>
        </div>
    )
}

export default SectionThree