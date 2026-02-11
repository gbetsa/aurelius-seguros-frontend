// ModalContext.jsx
import { createContext, useState, useContext } from "react";
import CotacaoModal from "../components/cotacaoModal";

const ModalContext = createContext();

export function ModalProvider({ children }) {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const openModal = (service) => {
    setSelectedService(service);
    setModalIsOpen(true);
  };
  const closeModal = () => setModalIsOpen(false);

  return (
    <ModalContext.Provider value={{ openModal, closeModal }}>
      {children}
      <CotacaoModal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        selectedService={selectedService}
        setSelectedService={setSelectedService}
      />
    </ModalContext.Provider>
  );
}

// Hook para facilitar uso do contexto
export function useModal() {
  return useContext(ModalContext);
}
