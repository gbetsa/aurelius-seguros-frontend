import styles from "./styles.module.css"

import Container from "../../container"

import { useContext } from "react"
import { DataContext } from "../../../context/dataContext"

function SectionOne(){
    const { data } = useContext(DataContext);
    return (
        <div className={styles.sectionOne}>
            <Container>
                <div className={styles.container}>
                    <img src={`${import.meta.env.VITE_API_URL}${data.seguradoras.seguradorasSectionOne[0].image}`} alt="Slide 1" />
                    <div className={styles.text}>
                        <h3>{data.seguradoras.seguradorasSectionOne[0].title}</h3>
                        <p>
                            {data.seguradoras.seguradorasSectionOne[0].description}
                        </p>
                    </div>
                    <div className={styles.overlay_1}></div>
                </div>
            </Container>
        </div>
    )
}

export default SectionOne