import React from "react";

export default function TabButton({ title, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`relative px-5 py-2 rounded-xl font-medium transition-all duration-300 overflow-hidden ${
        active
          ? "bg-black text-white shadow-inner"
          : "bg-[#3a3b40] text-gray-300 hover:text-white"
      }`}
    >
      <span
        className={`absolute inset-0 bg-gradient-to-r from-gray-500 to-gray-300 opacity-0 hover:opacity-20 transition-opacity duration-300`}
      ></span>
      {title}
    </button>
  );
}
