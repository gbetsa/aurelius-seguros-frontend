import { Outlet, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import SectionOne from "../../components/blog/sectionOne";
import SectionTwo from "../../components/blog/sectionTwo";

function Blog() {
  const { id } = useParams();

  // Se existe um ID, mostra só o artigo
  if (id) return <Outlet />;

  return (
    <>
      <Helmet>
        {/* Título e descrição para motores de busca */}
        <title>Aurelius Blog | Dicas, notícias e conteúdos sobre seguros e consórcios</title>
        <meta
          name="description"
          content="Acompanhe o blog da Aurelius com dicas, notícias e conteúdos relevantes sobre seguros, consórcios e proteção financeira."
        />
        <meta
          name="keywords"
          content="blog, seguros, consórcios, dicas, notícias, proteção financeira, Aurelius, conteúdo"
        />
        <meta name="author" content="Aurelius Corretora" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://aureliuseguros.com.br/blog" />

        {/* Open Graph para redes sociais (Facebook, LinkedIn, etc) */}
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:site_name" content="Aurelius Corretora" />
        <meta
          property="og:title"
          content="Aurelius Blog | Dicas, notícias e conteúdos sobre seguros e consórcios"
        />
        <meta
          property="og:description"
          content="Fique por dentro das novidades em seguros e consórcios com a Aurelius. Informações úteis para sua segurança financeira."
        />
        <meta property="og:url" content="https://aureliuseguros.com.br/blog" />
        <meta
          property="og:image"
          content="https://aureliuseguros.com.br/logo.png"
        />

        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Aurelius Blog | Dicas, notícias e conteúdos sobre seguros e consórcios"
        />
        <meta
          name="twitter:description"
          content="Conteúdos exclusivos sobre seguros e consórcios para você se informar e proteger."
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

export default Blog;
