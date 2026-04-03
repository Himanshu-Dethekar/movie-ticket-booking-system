import { createContext, useState, useEffect } from "react";

export const CityContext = createContext();

export const CityProvider = ({ children }) => {
  const [city, setCity] = useState(localStorage.getItem("city") || null);
  const [isCityModalOpen, setIsCityModalOpen] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("city")) {
      setIsCityModalOpen(true);
    }
  }, []);

  const changeCity = (newCity) => {
    setCity(newCity);
    localStorage.setItem("city", newCity);
    setIsCityModalOpen(false);
  };

  return (
    <CityContext.Provider value={{ city, isCityModalOpen, setIsCityModalOpen, changeCity }}>
      {children}
    </CityContext.Provider>
  );
};
