import React from 'react';

const Select = ({
  label,
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  error,
  icon,
  required = false,
  className = '',
  ...props
}) => {
  return (
    <div className="space-y-2">
      {label && (
        <label className="text-white font-medium flex items-center gap-2">
          {icon && icon}
          {label}
          {required && <span className="text-red-300">*</span>}
        </label>
      )}
      <select
        value={value}
        onChange={onChange}
        className={`w-full p-4 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 ${
          error ? 'border-red-300 bg-red-50/20' : ''
        } ${className}`}
        {...props}
      >
        <option value="" className="text-gray-800">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value} className="text-gray-800">
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-red-300 text-sm">{error}</p>
      )}
    </div>
  );
};

export default Select;