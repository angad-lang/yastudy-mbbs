"use client";
import React from "react";

type InputProps = {
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
};

const Input: React.FC<InputProps> = React.memo(function Input({
  name,
  value,
  onChange,
  placeholder,
  type = "text",
}) {
  return (
    <input
      name={name}
      value={value || ""}
      onChange={onChange}
      type={type}
      placeholder={placeholder}
      className="w-full p-3 rounded-xl border border-gray-300 bg-white/90 shadow-sm focus:outline-none focus:ring-2 focus:ring-deepblue transition"
    />
  );
});

export default Input;
