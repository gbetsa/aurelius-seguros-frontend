import { Helmet } from "react-helmet-async";

import SectionOne from "../../components/trabalheConosco/sectionOne";
import SectionTwo from "../../components/trabalheConosco/sectionTwo";

function TrabalheConosco() {
  return (
    <>
      <Helmet>
        {/* Título e descrição para motores de busca */}
        <title>Trabalhe Conosco | Aurelius Corretora de Seguros e Consórcios</title>
        <meta
          name="description"
          content="Junte-se à equipe da Aurelius Corretora. Oportunidades de carreira em seguros e consórcios. Envie seu currículo e venha crescer conosco."
        />
        <meta
          name="keywords"
          content="trabalhe conosco, vagas, carreira, emprego, seguros, consórcios, Aurelius"
        />
        <meta name="author" content="Aurelius Corretora" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://aureliuseguros.com.br/trabalhe-conosco" />

        {/* Open Graph para redes sociais */}
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:site_name" content="Aurelius Corretora" />
        <meta
          property="og:title"
          content="Trabalhe Conosco | Aurelius Corretora de Seguros e Consórcios"
        />
        <meta
          property="og:description"
          content="Faça parte da equipe Aurelius. Veja nossas vagas abertas e envie seu currículo para atuar no mercado de seguros e consórcios."
        />
        <meta
          property="og:url"
          content="https://aureliuseguros.com.br/trabalhe-conosco"
        />
        <meta
          property="og:image"
          content="https://aureliuseguros.com.br/logo.png"
        />

        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Trabalhe Conosco | Aurelius Corretora de Seguros e Consórcios"
        />
        <meta
          name="twitter:description"
          content="Venha trabalhar com a gente na Aurelius Corretora. Confira as vagas disponíveis e envie seu currículo."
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
    </>
  );
}

export default TrabalheConosco;
