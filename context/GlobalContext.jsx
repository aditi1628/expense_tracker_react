import { createContext, useCallback, useState } from "react";

export const GlobalContext = createContext();

const GlobalProvider = ({ children }) => {
  // STATES
  const [expenses, setExpenses] = useState(0);

  // FUNCTIONS
  const handleAddExpenses = useCallback((val) => {
    if (!isNaN(val)) setExpenses((prev) => prev + val);
  }, []);

  return (
    <GlobalContext.Provider
      value={{
        expenses,
        handleAddExpenses,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default GlobalProvider;
