import { Helmet } from "react-helmet-async";

import SectionOne from "../../components/seguradoras/sectionOne";
import SectionTwo from "../../components/seguradoras/sectionTwo";

function Seguradoras() {
  return (
    <>
      <Helmet>
        {/* Título e descrição para motores de busca */}
        <title>Seguradoras | Aurelius Corretora de Seguros e Consórcios</title>
        <meta
          name="description"
          content="Conheça as seguradoras parceiras da Aurelius Corretora. Oferecemos diversas opções de seguros com segurança e confiança."
        />
        <meta
          name="keywords"
          content="seguradoras, parceiros, seguros, proteção, Aurelius Corretora, seguro auto, seguro vida, consórcios"
        />
        <meta name="author" content="Aurelius Corretora" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://aureliuseguros.com.br/seguradoras" />

        {/* Open Graph para redes sociais */}
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:site_name" content="Aurelius Corretora" />
        <meta
          property="og:title"
          content="Seguradoras | Aurelius Corretora de Seguros e Consórcios"
        />
        <meta
          property="og:description"
          content="Descubra as seguradoras parceiras da Aurelius e escolha o seguro ideal para você com tranquilidade."
        />
        <meta
          property="og:url"
          content="https://aureliuseguros.com.br/seguradoras"
        />
        <meta
          property="og:image"
          content="https://aureliuseguros.com.br/logo.png"
        />

        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Seguradoras | Aurelius Corretora de Seguros e Consórcios"
        />
        <meta
          name="twitter:description"
          content="Conheça as seguradoras parceiras e escolha o melhor seguro para sua proteção com a Aurelius."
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

export default Seguradoras;
