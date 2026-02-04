import React, { createContext, useContext, useState, useEffect } from "react";
import { formAPI } from "../summaryApi/api";

const FormContext = createContext();

export const useFormContext = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("useFormContext must be used within FormProvider");
  }
  return context;
};

export const FormProvider = ({ children }) => {
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchForms = async () => {
    try {
      setLoading(true);
      const data = await formAPI.getAllForms();
      setForms(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createForm = async (formData) => {
    try {
      const newForm = await formAPI.createForm(formData);
      setForms([newForm, ...forms]);
      return newForm;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateForm = async (id, formData) => {
    try {
      const updatedForm = await formAPI.updateForm(id, formData);
      setForms(forms.map((form) => (form._id === id ? updatedForm : form)));
      return updatedForm;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteForm = async (id) => {
    try {
      await formAPI.deleteForm(id);
      setForms(forms.filter((form) => form._id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  useEffect(() => {
    fetchForms();
  }, []);

  const value = {
    forms,
    loading,
    error,
    fetchForms,
    createForm,
    updateForm,
    deleteForm,
  };

  return <FormContext.Provider value={value}>{children}</FormContext.Provider>;
};
