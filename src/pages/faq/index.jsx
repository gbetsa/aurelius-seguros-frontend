import { Helmet } from "react-helmet-async";

import SectionOne from "../../components/faq/sectionOne";
import SectionTwo from "../../components/faq/sectionTwo";

function Faq() {
  return (
    <>
      <Helmet>
        {/* Título e descrição para motores de busca */}
        <title>FAQ | Aurelius Corretora de Seguros e Consórcios</title>
        <meta
          name="description"
          content="Dúvidas frequentes sobre seguros e consórcios. Encontre respostas rápidas e claras para suas perguntas na Aurelius Corretora."
        />
        <meta
          name="keywords"
          content="FAQ, dúvidas frequentes, seguros, consórcios, perguntas, respostas, Aurelius Corretora"
        />
        <meta name="author" content="Aurelius Corretora" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://aureliuseguros.com.br/faq" />

        {/* Open Graph para redes sociais */}
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:site_name" content="Aurelius Corretora" />
        <meta
          property="og:title"
          content="FAQ | Aurelius Corretora de Seguros e Consórcios"
        />
        <meta
          property="og:description"
          content="Confira as respostas para as principais dúvidas sobre seguros e consórcios na Aurelius Corretora."
        />
        <meta
          property="og:url"
          content="https://aureliuseguros.com.br/faq"
        />
        <meta
          property="og:image"
          content="https://aureliuseguros.com.br/logo.png"
        />

        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="FAQ | Aurelius Corretora de Seguros e Consórcios"
        />
        <meta
          name="twitter:description"
          content="Dúvidas frequentes sobre seguros e consórcios. Encontre respostas rápidas na Aurelius."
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

export default Faq;
