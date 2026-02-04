import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { formAPI } from "../summaryApi/api";

const PublicForm = () => {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [responses, setResponses] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchForm = async () => {
      try {
        const data = await formAPI.getForm(id);
        setForm(data);

        // Initialize responses object
        const initialResponses = {};
        data.fields.forEach((field) => {
          initialResponses[field.label] = "";
        });
        setResponses(initialResponses);
      } catch (err) {
        console.log(err);
        setError("Form not found");
      } finally {
        setLoading(false);
      }
    };

    fetchForm();
  }, [id]);

  const handleChange = (label, value) => {
    setResponses({
      ...responses,
      [label]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await formAPI.submitResponse({
        formId: id,
        responses,
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || "Error submitting form");
    }
  };

   if (loading) {
    return (
      <div className="flex justify-center items-center min-h-100 text-ocean-light text-xl font-semibold">
        <span>Loading form...</span>
        <div className="ml-4 w-10 h-10 border-4 border-ocean-light/20 border-t-ocean-light rounded-full animate-spin"></div>
      </div>
    );
  }

 if (error) {
    return (
      <div className="max-w-3xl mx-auto my-16 animate-fade-in-up">
        <div className="bg-pearl rounded-3xl p-10 shadow-2xl">
          <div className="p-5 bg-coral/10 border-2 border-coral text-coral rounded-xl text-center font-semibold">
            {error}
          </div>
        </div>
      </div>
    );
  }

   if (submitted) {
    return (
      <div className="max-w-3xl mx-auto my-16 animate-fade-in-up">
        <div className="bg-pearl rounded-3xl p-10 shadow-2xl">
          <div className="p-5 bg-linear-to-r from-emerald/10 to-emerald/20 border-2 border-emerald text-emerald rounded-xl text-center font-semibold">
            Thank you! Your response has been submitted successfully.
          </div>
        </div>
      </div>
    );
  }

  if (!form) {
    return null;
  }

  if (!form) {
    return null;
  }

  if (form.status === 'closed') {
    return (
      <div className="max-w-3xl mx-auto my-16 animate-fade-in-up">
        <div className="bg-pearl rounded-3xl p-10 shadow-2xl">
          <div className="p-5 bg-coral/10 border-2 border-coral text-coral rounded-xl text-center font-semibold">
            This form is currently closed.
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="max-w-3xl mx-auto my-16 animate-fade-in-up">
      <div className="bg-pearl rounded-3xl p-10 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-ocean-light to-seafoam"></div>

        <h1 className="font-display text-4xl md:text-5xl font-extrabold text-navy text-center mb-10 tracking-tight">
          {form.title}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {form.fields.map((field, index) => (
            <div key={index} className="space-y-2">
              <label className="block font-display font-semibold text-navy text-sm uppercase tracking-wider">
                {field.label}
                {field.required && <span className="text-coral ml-1">*</span>}
              </label>

              {field.type === "textarea" ? (
                <textarea
                  value={responses[field.label]}
                  onChange={(e) => handleChange(field.label, e.target.value)}
                  required={field.required}
                  rows="4"
                  className="w-full px-5 py-4 border-2 border-ocean-mid/20 rounded-xl text-base font-body transition-all duration-400 focus:outline-none focus:border-ocean-light focus:shadow-lg focus:shadow-ocean-light/10 focus:-translate-y-0.5 bg-white resize-none"
                />
              ) : (
                <input
                  type={field.type}
                  value={responses[field.label]}
                  onChange={(e) => handleChange(field.label, e.target.value)}
                  required={field.required}
                  className="w-full px-5 py-4 border-2 border-ocean-mid/20 rounded-xl text-base font-body transition-all duration-400 focus:outline-none focus:border-ocean-light focus:shadow-lg focus:shadow-ocean-light/10 focus:-translate-y-0.5 bg-white"
                />
              )}
            </div>
          ))}

          <div className="flex justify-center pt-4">
            <button
              type="submit"
              className="px-12 py-5 bg-emerald-500 text-white text-lg font-semibold rounded-xl uppercase tracking-wider hover:-translate-y-1 hover:shadow-2xl hover:shadow-ocean-mid/40 transition-all duration-300 active:scale-95 min-w-50"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PublicForm;
