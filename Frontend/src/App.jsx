import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { FormProvider } from "./context/FormContext";
import AdminDashboard from "./components/AdminDashboard";
import PublicForm from "./components/PublicForm";
import "./App.css";

function App() {
  return (
    <FormProvider>
      <Router>
        <div className="min-h-screen max-w-7xl mx-auto px-5 py-10">
          <header className="text-center mb-16 animate-fade-in-down">
            <Link to="/" className="no-underline">
              <h1 className="font-display text-5xl md:text-7xl font-extrabold text-pearl tracking-tight mb-3 drop-shadow-2xl">
                No-Code Form Builder
              </h1>
            </Link>
            <p className="text-lg text-seafoam font-medium tracking-widest uppercase">
              MERN Stack Edition
            </p>
          </header>

          <Routes>
            <Route path="/" element={<AdminDashboard />} />
            <Route path="/form/:id" element={<PublicForm />} />
          </Routes>
        </div>
      </Router>
    </FormProvider>
  );
}

export default App;
