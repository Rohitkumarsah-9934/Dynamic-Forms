import React, { useState } from "react";
import { useFormContext } from "../context/FormContext";

const FormBuilder = ({ form, onClose }) => {
  const { createForm, updateForm } = useFormContext();
  const [title, setTitle] = useState(form?.title || "");
  const [fields, setFields] = useState(form?.fields || []);
  const [newFieldLabel, setNewFieldLabel] = useState("");
  const [newFieldType, setNewFieldType] = useState("text");
  const [success, setSuccess] = useState(false);

  const handleAddField = () => {
    if (newFieldLabel.trim()) {
      setFields([
        ...fields,
        {
          label: newFieldLabel,
          type: newFieldType,
          required: false,
        },
      ]);
      setNewFieldLabel("");
      setNewFieldType("text");
    }
  };

  const handleRemoveField = (index) => {
    setFields(fields.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = { title, fields };
      if (form) {
        await updateForm(form._id, formData);
      } else {
        await createForm(formData);
      }
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        if (!form) {
          setTitle("");
          setFields([]);
        }
      }, 2000);
    } catch (err) {
      console.error("Error saving form:", err);
    }
  };

  return (
    <div className="bg-pearl rounded-3xl p-10 shadow-2xl relative overflow-hidden group transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_90px_rgba(13,36,56,0.3)]">
      {/* Top gradient bar */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-red-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>

      <div className="mb-8 pb-5 border-b-2 border-ocean-mid/10">
        <h2 className="font-display text-3xl font-bold text-navy tracking-tight">
          {form ? "Edit Form" : "Create New Form"}
        </h2>
      </div>

      {success && (
        <div className="mb-6 p-5 bg-emerald-200 border-2 border-emerald text-emerald rounded-xl text-center font-semibold animate-scale-in">
          Form {form ? "updated" : "created"} successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Form Title */}
        <div className="space-y-2">
          <label className="block font-display font-semibold text-navy text-sm uppercase tracking-wider">
            Form Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter form title"
            required
            className="w-full px-5 py-4 border-2 border-ocean-mid/20 rounded-xl text-base font-body transition-all duration-400 focus:outline-none focus:border-ocean-light focus:shadow-lg focus:shadow-ocean-light/10 focus:-translate-y-0.5 bg-white"
          />
        </div>

        {/* Form Fields */}
        <div className="space-y-2">
          <label className="block font-display font-semibold text-navy text-sm uppercase tracking-wider">
            Form Fields
          </label>

          {fields.length > 0 && (
            <div className="space-y-3 mb-4">
              {fields.map((field, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 bg-white  rounded-xl border-2 border-ocean-mid/15 animate-scale-in"
                >
                  <span className="flex-1 font-semibold text-navy">
                    {field.label}{" "}
                    <span className="text-ocean-mid text-sm">
                      ({field.type})
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveField(index)}
                    className="px-4 py-2 bg-red-500 text-white text-xs font-semibold rounded-lg uppercase tracking-wide hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 active:scale-95"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_auto] gap-3 items-end">
            <input
              type="text"
              value={newFieldLabel}
              onChange={(e) => setNewFieldLabel(e.target.value)}
              placeholder="Field label (e.g., Name, Email)"
              className="px-5 py-4 border-2 border-ocean-mid/20 rounded-xl text-base transition-all duration-400 focus:outline-none focus:border-ocean-light focus:shadow-lg focus:shadow-ocean-light/10 bg-white"
            />
            <select
              value={newFieldType}
              onChange={(e) => setNewFieldType(e.target.value)}
              className="px-5 py-4 border-2 border-ocean-mid/20 rounded-xl text-base transition-all duration-400 focus:outline-none focus:border-ocean-light focus:shadow-lg focus:shadow-ocean-light/10 bg-white"
            >
              <option value="text">Text</option>
              <option value="email">Email</option>
              <option value="number">Number</option>
              <option value="textarea">Textarea</option>
            </select>
            <button
              type="button"
              onClick={handleAddField}
              className="px-6 py-4 bg-emerald-500 text-white font-semibold rounded-xl uppercase text-xs tracking-wider hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 active:scale-95"
            >
              + Add Field
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 justify-end pt-4">
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="px-7 py-3.5 bg-rose-500 text-white font-semibold rounded-xl uppercase text-xs tracking-wider hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 active:scale-95"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="px-7 py-3.5 bg-amber-600 text-white font-semibold rounded-xl uppercase text-xs tracking-wider hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ocean-mid/40 transition-all duration-300 active:scale-95"
          >
            {form ? "Update Form" : "Save Form"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormBuilder;
