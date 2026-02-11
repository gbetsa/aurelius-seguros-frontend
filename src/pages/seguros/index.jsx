import { Helmet } from "react-helmet-async";

import SectionOne from "../../components/seguros/sectionOne";
import SectionTwo from "../../components/seguros/sectionTwo";
import SectionThree from "../../components/seguros/sectionThree";

function Seguros() {
  return (
    <>
      <Helmet>
        {/* Título e descrição para motores de busca */}
        <title>Aurelius | Seguros para sua proteção e tranquilidade</title>
        <meta
          name="description"
          content="Conheça nossos seguros personalizados para proteger você, sua família e seu patrimônio. Atendimento especializado e soluções completas."
        />
        <meta
          name="keywords"
          content="seguros, seguro auto, seguro vida, seguro residencial, proteção, corretora de seguros, Aurelius"
        />
        <meta name="author" content="Aurelius Corretora" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://aureliuseguros.com.br/seguros" />

        {/* Open Graph para redes sociais (Facebook, LinkedIn, etc) */}
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:site_name" content="Aurelius Corretora" />
        <meta
          property="og:title"
          content="Aurelius | Seguros para sua proteção e tranquilidade"
        />
        <meta
          property="og:description"
          content="Proteja o que importa com os melhores seguros da Aurelius Corretora. Atendimento dedicado para você."
        />
        <meta property="og:url" content="https://aureliuseguros.com.br/seguros" />
        <meta
          property="og:image"
          content="https://aureliuseguros.com.br/logo.png"
        />

        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Aurelius | Seguros para sua proteção e tranquilidade"
        />
        <meta
          name="twitter:description"
          content="Seguros completos e atendimento especializado para você e sua família. Conheça Aurelius."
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

export default Seguros;
