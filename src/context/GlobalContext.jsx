import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

export const GlobalContext = createContext(null);

const CONTACT_STORAGE_KEY = "contacts";
const initialContacts = () => {
  try {
    const saved = localStorage.getItem(CONTACT_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Error loading contacts from localStorage:", error);
    return [];
  }
};

const initialFormData = {
  name: "",
  phone: "",
  address: "",
  facebook: "",
  linkedin: "",
  education: [],
  projects: [],
  skills: [],
  workExperience: [],
};

const GlobalProvider = ({ children }) => {
  const [contacts, setContacts] = useState(initialContacts);

  useEffect(() => {
    localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(contacts));
  }, [contacts]);

  const addContact = useCallback((newContact) => {
    setContacts((prevContacts) => [
      { ...newContact, id: newContact.id || Date.now() },
      ...prevContacts,
    ]);
  }, []);

  const deleteContact = useCallback((id) => {
    setContacts((prevContacts) => prevContacts.filter((c) => c.id !== id));
  }, []);

  const updateContact = useCallback((updatedContact) => {
    setContacts((prev) =>
      prev.map((c) => (c.id === updatedContact.id ? updatedContact : c))
    );
  }, []);

  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(initialFormData);

  const updateFormData = useCallback((newData) => {
    setFormData((prevData) => ({ ...prevData, ...newData }));
  }, []);

  const nextStep = useCallback(
    () => setCurrentStep((prev) => (prev < 4 ? prev + 1 : prev)),
    []
  );
  const prevStep = useCallback(
    () => setCurrentStep((prev) => (prev > 1 ? prev - 1 : prev)),
    []
  );

  const resetForm = useCallback(() => {
    setCurrentStep(1);
    setFormData(initialFormData);
  }, []);

  const globalContextValue = {
    contacts,
    addContact,
    deleteContact,
    updateContact,

    currentStep,
    formData,
    updateFormData,
    nextStep,
    prevStep,
    resetForm,
  };

  return (
    <GlobalContext.Provider value={globalContextValue}>
      {children}
    </GlobalContext.Provider>
  );
};

export default GlobalProvider;

export const useContacts = () => {
  const context = useContext(GlobalContext);
  if (context === null) {
    throw new Error("useContacts must be used within a GlobalProvider");
  }

  const { contacts, addContact, deleteContact, updateContact } = context;
  return { contacts, addContact, deleteContact, updateContact };
};

export const useFormContext = () => {
  const context = useContext(GlobalContext);
  if (context === null) {
    throw new Error("useFormContext must be used within a GlobalProvider");
  }

  const {
    currentStep,
    formData,
    updateFormData,
    nextStep,
    prevStep,
    resetForm,
  } = context;
  return {
    currentStep,
    formData,
    updateFormData,
    nextStep,
    prevStep,
    resetForm,
  };
};
