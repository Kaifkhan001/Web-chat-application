import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

interface inputSchema {
  label: string;
  placeholder: string;
  EyeIcon?: boolean;
  onchange: (value: string) => void;
  isPhoneNumber?: boolean;
}

const countryCodes = [
  { code: "+91", country: "India" },
  { code: "+44", country: "UK" },
  { code: "+1", country: "UK" },
  { code: "+61", country: "Australia" },
  { code: "+81", country: "Japan" },
  // Add more if needed
];

const InputBox = ({
  label,
  placeholder,
  EyeIcon,
  onchange,
  isPhoneNumber = false,
}: inputSchema) => {
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [selectedCode, setSelectedCode] = useState(countryCodes[0].code);
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="mb-4 w-full max-w-md">
      <label className="block text-sm font-medium text-white/70 mb-2">{label}</label>
      <div className="flex relative w-full">
        {/* Country Code Selector */}
        {isPhoneNumber && (
          <div className="relative z-10">
            <button
              type="button"
              onClick={() => setShowDropdown(!showDropdown)}
              className="h-full px-3 bg-gray-700 text-white rounded-l-lg flex items-center justify-between min-w-[80px] whitespace-nowrap"
            >
              <span>{selectedCode}</span>
              <svg
                className={`w-4 h-4 ml-1 transition-transform ${
                  showDropdown ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {showDropdown && (
              <ul className="absolute top-full left-0 right-0 bg-gray-700 text-white rounded-b-md shadow-md max-h-48 overflow-auto w-full">
                {countryCodes.map(({ code, country }) => (
                  <li
                    key={code}
                    className="px-3 py-2 hover:bg-gray-600 cursor-pointer flex justify-between items-center text-[10px] whitespace-nowrap "
                    onClick={() => {
                      setSelectedCode(code);
                      setShowDropdown(false);
                    }}
                  >
                    <span className="truncate">{country}</span>
                    <span className="ml-2">{code}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Input Box */}
        <div className="relative flex-grow">
          <input
            type={
              EyeIcon && !isPhoneNumber
                ? showConfirmPassword
                  ? "text"
                  : "password"
                : "text"
            }
            placeholder={placeholder}
            onChange={(e) => onchange(e.target.value)}
            className={`w-full rounded-r-xl bg-white/[0.04] border border-white/10 pl-3 pr-4 py-3 outline-none focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/20 placeholder:text-white/30 ${
              isPhoneNumber ? "rounded-r-lg" : "rounded-lg"
            } `}
          />

          {/* Eye Icon */}
          {EyeIcon && !isPhoneNumber && (
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default InputBox;
