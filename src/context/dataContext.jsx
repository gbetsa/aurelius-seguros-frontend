import { createContext, useEffect, useState } from "react";

export const DataContext = createContext();

export const DataContextProvider = ({ children }) => {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [contatos, setContatos] = useState([]);
  const [loadingContatos, setLoadingContatos] = useState(true);

  const apiUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    setLoading(true);
    fetch(`${apiUrl}/api`)
      .then((response) => {
        if (!response.ok) throw new Error("Erro na resposta da API");
        return response.json();
      })
      .then((dataJson) => {
        setData(dataJson);
      })
      .catch((err) => {
        console.error("Erro ao carregar os dados:", err);
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    setLoadingContatos(true);
    fetch(`${apiUrl}/api/contatos`)
      .then((response) => {
        if (!response.ok) throw new Error("Erro na resposta da API");
        return response.json();
      })
      .then((dataContatos) => {
        setContatos(dataContatos);
      })
      .catch((err) => {
        console.error("Erro ao carregar os dados:", err);
        setError(true);
      })
      .finally(() => {
        setLoadingContatos(false);
      });
  }, []);

  return (
    <DataContext.Provider value={{ data, loading, error, contatos, loadingContatos }}>
      {children}
    </DataContext.Provider>
  );
};
