import { Helmet } from "react-helmet-async";

import SectionOne from "../../components/quemSomos/sectionOne";
import SectionTwo from "../../components/quemSomos/sectionTwo";
import SectionThree from "../../components/quemSomos/sectionThree";

function QuemSomos() {
  return (
    <>
      <Helmet>
        {/* Título e descrição para motores de busca */}
        <title>Quem Somos | Aurelius Corretora de Seguros e Consórcios</title>
        <meta
          name="description"
          content="Conheça a Aurelius Corretora, especialista em seguros e consórcios. Nossa missão é proteger você e sua família com transparência e confiança."
        />
        <meta
          name="keywords"
          content="quem somos, sobre nós, corretora de seguros, consórcios, Aurelius, transparência, confiança"
        />
        <meta name="author" content="Aurelius Corretora" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://aureliuseguros.com.br/quem-somos" />

        {/* Open Graph para redes sociais */}
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:site_name" content="Aurelius Corretora" />
        <meta
          property="og:title"
          content="Quem Somos | Aurelius Corretora de Seguros e Consórcios"
        />
        <meta
          property="og:description"
          content="Saiba mais sobre a história, valores e compromisso da Aurelius Corretora em oferecer as melhores soluções para você."
        />
        <meta
          property="og:url"
          content="https://aureliuseguros.com.br/quem-somos"
        />
        <meta
          property="og:image"
          content="https://aureliuseguros.com.br/logo.png"
        />

        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Quem Somos | Aurelius Corretora de Seguros e Consórcios"
        />
        <meta
          name="twitter:description"
          content="Conheça a Aurelius Corretora e sua missão de proteger você e sua família com soluções em seguros e consórcios."
        />
        <meta
          name="twitter:image"
          content="https://aureliuseguros.com.br/logo.png"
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
    </>
  );
}

export default QuemSomos;
