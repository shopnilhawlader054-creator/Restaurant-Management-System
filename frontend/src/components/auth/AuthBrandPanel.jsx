import React from "react";

const AuthBrandPanel = ({
  badgeText,
  headlineTop,
  headlineAccent,
  description,
}) => {
  return (
    <div className="text-center py-8">
      <div className="inline-block mb-4">
        <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-amber-500"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.21L7 14.14 2 9.27l6.91-1.02L12 2z" />
          </svg>
        </div>
        <span className="text-xs font-medium uppercase tracking-wider text-amber-600">{badgeText}</span>
      </div>
      <h2 className="text-2xl font-bold text-[#2A0808] mb-1">{headlineTop}</h2>
      <h2 className="text-2xl font-medium text-amber-500 mb-4">{headlineAccent}</h2>
      <p className="text-[#6B4E46] text-sm">{description}</p>
    </div>
  );
};

export default AuthBrandPanel;