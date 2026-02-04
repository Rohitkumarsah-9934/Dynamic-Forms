import React, { useState, useEffect } from "react";
import { formAPI } from "../summaryApi/api";

const FormResponses = ({ formId, formTitle }) => {
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResponses = async () => {
      try {
        const data = await formAPI.getResponses(formId);

        setResponses(data);
      } catch (err) {
        console.error("Error fetching responses:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchResponses();
  }, [formId]);

  if (loading) {
    return (
      <div className="bg-pearl rounded-3xl p-10 shadow-2xl">
        <div className="flex justify-center items-center min-h-50 text-ocean-light text-xl font-semibold">
          <span>Loading responses...</span>
          <div className="ml-4 w-10 h-10 border-4 border-ocean-light/20 border-t-ocean-light rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-pearl rounded-3xl p-10 shadow-2xl relative overflow-hidden group transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_90px_rgba(13,36,56,0.3)]">
      {/* Top gradient bar */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-red-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>

      <div className="mb-8 pb-5 border-b-2 border-ocean-mid/10">
        <h2 className="font-display text-3xl font-bold text-navy tracking-tight">
          Responses
        </h2>
      </div>

      <div className="mb-6">
        <h3 className="text-xl font-display font-semibold text-ocean-mid mb-2">
          {formTitle}
        </h3>
        <p className="text-navy/60 text-sm">
          Total Responses:{" "}
          <span className="font-bold text-ocean-mid">{responses.length}</span>
        </p>
      </div>

      {responses.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl opacity-20 mb-5">📊</div>
          <p className="font-display text-xl font-medium text-navy/50">
            No responses yet
          </p>
        </div>
      ) : (
        <div className="space-y-5 max-h-150 overflow-y-auto pr-2 custom-scrollbar">
          {responses.map((response, index) => (
            <div
              key={response._id}
              className="p-6 bg-red-500 rounded-2xl border-l-4 border-ocean-light shadow-lg animate-fade-in-left"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="mb-3 font-bold text-xs text-ocean-mid uppercase tracking-widest">
                Response #{responses.length - index}
              </div>
              <pre className="font-mono text-sm text-navy leading-relaxed whitespace-pre-wrap wrap-break-word bg-white/50 p-4 rounded-lg">
                {JSON.stringify(
                  Object.fromEntries(response.responses),
                  null,
                  2,
                )}
              </pre>
              <div className="mt-3 text-xs text-navy/50">
                Submitted: {new Date(response.createdAt).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FormResponses;
