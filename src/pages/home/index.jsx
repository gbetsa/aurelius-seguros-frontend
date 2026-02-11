import styles from "./styles.module.css";

import SectionOne from "../../components/home/SectionOne";
import SectionTwo from "../../components/home/sectionTwo";
import SectionThree from "../../components/home/sectionThree";
import SectionFour from "../../components/home/sectionFour";
import SectionFive from "../../components/home/sectionFive";
import SectionSix from "../../components/home/sectionSix";
import SectionSeven from "../../components/home/sectionSeven";

import { Helmet } from "react-helmet-async";

function Home() {
  return (
    <div className={styles.container}>
      <Helmet>
        {/* Título e descrição para motores de busca */}
        <title>Aurelius | Corretora de Seguros e Consórcios</title>
        <meta
          name="description"
          content="Aurelius oferece seguros e consórcios para proteger seu futuro com segurança e confiança. Atendimento especializado para você."
        />
        <meta
          name="keywords"
          content="seguros, consórcios, corretora, proteção, seguro auto, seguro vida, consórcio imobiliário, consórcio automóvel"
        />
        <meta name="author" content="Aurelius Corretora" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://aureliuseguros.com.br" />

        {/* Open Graph para redes sociais (Facebook, LinkedIn, etc) */}
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:site_name" content="Aurelius Corretora" />
        <meta
          property="og:title"
          content="Aurelius | Corretora de Seguros e Consórcios"
        />
        <meta
          property="og:description"
          content="Proteja seu futuro com nossos seguros e consórcios. Atendimento especializado para você e sua família."
        />
        <meta
          property="og:url"
          content="https://aureliuseguros.com.br"
        />
        <meta
          property="og:image"
          content="https://aureliuseguros.com.br/logo.png"
        />

        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Aurelius | Corretora de Seguros e Consórcios"
        />
        <meta
          name="twitter:description"
          content="Seguros e consórcios para você com atendimento especializado. Conheça a Aurelius."
        />
        <meta
          name="twitter:image"
          content="https://aureliuseguros.com.br/logo-og.png"
        />
        <meta name="twitter:creator" content="@aureliuscorretora" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

        {/* Responsividade */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Helmet>

      <SectionOne />
      <SectionTwo />
      <SectionThree />
      <SectionFour />
      <SectionFive />
      <SectionSix />
      <SectionSeven />
    </div>
  );
}

export default Home;
