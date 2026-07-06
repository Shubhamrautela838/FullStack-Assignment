import React from 'react'

const InputField = ({
  type = "text",
  placeholder,
  value,
  onChange,
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full p-4 rounded-xl bg-white/10 border border-white/20 mb-2 outline-none"
    />
  );
};

export default InputField;
