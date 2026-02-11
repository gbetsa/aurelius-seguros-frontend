import { Helmet } from "react-helmet-async";

import SectionOne from "../../components/consorcios/SectionOne";
import SectionTwo from "../../components/consorcios/sectionTwo";
import SectionThree from "../../components/consorcios/sectionThree";

function Consorcios() {
  return (
    <>
      <Helmet>
        {/* Título e descrição para motores de busca */}
        <title>Aurelius | Consórcios para seus sonhos e conquistas</title>
        <meta
          name="description"
          content="Conheça os consórcios Aurelius para realizar seus sonhos com segurança e condições facilitadas. Imóveis, veículos e muito mais."
        />
        <meta
          name="keywords"
          content="consórcios, consórcio imobiliário, consórcio automóvel, consórcio caminhão, consórcio moto, Aurelius, conquistas, planejamento financeiro"
        />
        <meta name="author" content="Aurelius Corretora" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://aureliuseguros.com.br/consorcios" />

        {/* Open Graph para redes sociais (Facebook, LinkedIn, etc) */}
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:site_name" content="Aurelius Corretora" />
        <meta
          property="og:title"
          content="Aurelius | Consórcios para seus sonhos e conquistas"
        />
        <meta
          property="og:description"
          content="Realize seus objetivos com os consórcios Aurelius. Planos flexíveis e atendimento especializado."
        />
        <meta property="og:url" content="https://aureliuseguros.com.br/consorcios" />
        <meta
          property="og:image"
          content="https://aureliuseguros.com.br/logo.png"
        />

        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Aurelius | Consórcios para seus sonhos e conquistas"
        />
        <meta
          name="twitter:description"
          content="Consórcios para imóveis, veículos e mais com a segurança da Aurelius. Planeje seu futuro."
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

export default Consorcios;
