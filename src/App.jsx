import "./App.css";
import { Outlet } from "react-router-dom";
import Header from "./components/header";
import Footer from "./components/footer";
import ScrollToTop from "./components/scrollToTop";
import BtnSocial from "./components/btnSocial";
import BtnSinistro from "./components/btnSinistro";

import { useContext } from "react";
import { DataContext } from "./context/dataContext";

import Loading from "./components/loading";
import Err from "./components/err";


function App() {
  const { loading, error } = useContext(DataContext);

  if (loading) {
    return (
      <>
        <Loading />
      </>
    );
  }

  if (error) {
    return (
      <>
        <Err />
      </>
    );
  }

  return (
    <>
      <Header />
      <ScrollToTop />
      <Outlet />
      <Footer />
      <BtnSocial />
      <BtnSinistro />
    </>
  );
}

export default App;
