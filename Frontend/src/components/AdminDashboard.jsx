import React, { useState } from "react";
import { useFormContext } from "../context/FormContext";
import FormBuilder from "../pages/FormBuilder";
import FormResponses from "../pages/FormResponses";

const AdminDashboard = () => {
  const { forms, loading, deleteForm } = useFormContext();
  const [selectedForm, setSelectedForm] = useState(null);
  const [showBuilder, setShowBuilder] = useState(false);
  const [showResponses, setShowResponses] = useState(false);

  const handleViewResponses = (form) => {
    setSelectedForm(form);
    setShowResponses(true);
    setShowBuilder(false);
  };

  const handleEditForm = (form) => {
    setSelectedForm(form);
    setShowBuilder(true);
    setShowResponses(false);
  };

  const handleCreateNew = () => {
    setSelectedForm(null);
    setShowBuilder(true);
    setShowResponses(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this form?")) {
      try {
        await deleteForm(id);
        if (selectedForm?._id === id) {
          setSelectedForm(null);
          setShowBuilder(false);
          setShowResponses(false);
        }
      } catch (err) {
        console.error("Error deleting form:", err);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-100 text-ocean-light text-xl font-semibold">
        <span>Loading forms...</span>
        <div className="ml-4 w-10 h-10 border-4 border-ocean-light/20 border-t-ocean-light rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 animate-fade-in-up">
      {/* Form List Card */}
      <div className="bg-pearl rounded-3xl p-10 shadow-2xl relative overflow-hidden group transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_90px_rgba(13,36,56,0.3)]">
        {/* Top gradient bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-ocean-light to-seafoam transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>

        <div className="flex justify-between items-center mb-8 pb-5 border-b-2 border-ocean-mid/10">
          <h2 className="font-display text-3xl font-bold text-navy tracking-tight">
            Form List
          </h2>
          <button
            onClick={handleCreateNew}
            className="relative px-7 py-3.5 bg-lime-600 text-white font-semibold rounded-xl uppercase text-xs tracking-wider overflow-hidden group/btn transition-all duration-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ocean-mid/40 active:scale-95"
          >
            <span className="relative z-10">Create New Form</span>
            <div className="absolute inset-0 bg-white/20 rounded-full scale-0 group-hover/btn:scale-[3] transition-transform duration-700"></div>
          </button>
        </div>

        {forms.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl opacity-20 mb-5">📋</div>
            <p className="font-display text-xl font-medium text-navy/50">
              No forms yet. Create your first one!
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4 max-h-125 overflow-y-auto pr-2 custom-scrollbar">
            {forms.map((form, index) => (
              <div
                key={form._id}
                className="flex flex-wrap md:flex-nowrap justify-between items-center p-5 bg-linear-to-r from-ocean-mid/5 to-seafoam/5 rounded-2xl border-2 border-transparent transition-all duration-400 hover:bg-ocean-mid/10 hover:border-seafoam hover:translate-x-1 animate-slide-in-right"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="font-display font-semibold text-navy text-lg mb-3 md:mb-0 w-full md:w-auto">
                  {form.title}
                </div>
                <div className="flex gap-3 items-center flex-wrap">
                  <span
                    className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide border-2 
                    ${
                      form.status === "open"
                        ? "bg-emerald/10 text-emerald border-emerald"
                        : "bg-coral/10 text-coral border-coral"
                    }`}
                  >
                    {form.status}
                  </span>
                  <button
                    onClick={() => handleViewResponses(form)}
                    className="px-4 py-2 bg-amber-600 text-white text-xs font-semibold rounded-lg uppercase tracking-wide hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 active:scale-95"
                  >
                    Responses
                  </button>
                  <button
                    onClick={() => handleEditForm(form)}
                    className="px-4 py-2 bg-emerald-500 text-white text-xs font-semibold rounded-lg uppercase tracking-wide hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 active:scale-95"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(form._id)}
                    className="px-4 py-2 bg-red-500 text-white text-xs font-semibold rounded-lg uppercase tracking-wide hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 active:scale-95"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Form Builder or Responses */}
      {showBuilder && (
        <FormBuilder
          form={selectedForm}
          onClose={() => {
            setShowBuilder(false);
            setSelectedForm(null);
          }}
        />
      )}

      {showResponses && selectedForm && (
        <FormResponses
          formId={selectedForm._id}
          formTitle={selectedForm.title}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
