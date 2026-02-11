import { createBrowserRouter } from "react-router-dom";

import PrivateRoute from "../components/privateRoute";

import App from "../App";
import Admin from "../pages/admin";
import Login from "../pages/login";

import Home from "../pages/home";
import Seguros from "../pages/seguros";
import Consorcios from "../pages/consorcios";
import Blog from "../pages/blog";
import Article from "../components/blog/article";
import QuemSomos from "../pages/quemSomos";
import Faq from "../pages/faq";
import Seguradoras from "../pages/seguradoras";
import TrabalheConosco from "../pages/trabalheConosco";

import NotFound from "../components/notFound";

export const router = createBrowserRouter([
  // Rotas publicas
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/seguros",
        element: <Seguros />,
      },
      {
        path: "/consorcios",
        element: <Consorcios />,
      },
      {
        path: "/blog",
        element: <Blog />,
        children: [
          {
            path: ":id",
            element: <Article />,
          },
        ],
      },
      {
        path: "/trabalhe-conosco",
        element: <TrabalheConosco />,
      },
      {
        path: "/quem-somos",
        element: <QuemSomos />,
      },
      {
        path: "/faq",
        element: <Faq />,
      },
      {
        path: "/seguradoras",
        element: <Seguradoras />,
      },
    ],
  },

  // Rotas privadas
  {
    path: "/admin",
    element: <PrivateRoute />,
    children: [
      {
        path: "",
        element: <Admin />,
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);
