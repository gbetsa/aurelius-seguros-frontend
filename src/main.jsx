import { createRoot } from "react-dom/client";
import "./index.css";

import { RouterProvider } from "react-router-dom";
import { router } from "./routers/routers.jsx";

import { DataContextProvider } from "./context/dataContext.jsx";
import { ModalProvider } from "./context/modalContext.jsx";

import { HelmetProvider } from "react-helmet-async";

createRoot(document.getElementById("root")).render(
  <DataContextProvider>
    <ModalProvider>
      <HelmetProvider>
        <RouterProvider router={router} />
      </HelmetProvider>
    </ModalProvider>
  </DataContextProvider>
);
