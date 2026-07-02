import { useState, useEffect } from 'react';

export interface AutocompleteInputProps {
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder?: string;
}

export function AutocompleteInput({ 
  value, 
  onChange, 
  options, 
  placeholder 
}: AutocompleteInputProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  
  const filteredOptions = options.filter(opt => 
    opt.toLowerCase().includes(value.toLowerCase()) && opt !== value
  ).slice(0, 5); // Limit to 5 options to not overburden UI

  useEffect(() => {
    setIsOpen(isFocused && filteredOptions.length > 0);
  }, [value, isFocused, filteredOptions.length]);

  return (
    <div className="relative flex-1">
      <input 
        type="text" 
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setTimeout(() => setIsFocused(false), 200)} // Delay to allow click
        placeholder={placeholder}
        className="w-full px-3 py-2 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-md focus:outline-none focus:ring-2 focus:ring-tardis"
      />
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-md shadow-lg max-h-48 overflow-y-auto">
          {filteredOptions.map((opt, i) => (
            <div 
              key={i}
              className="px-3 py-2 cursor-pointer hover:bg-tardis/10 text-sm"
              onClick={() => {
                onChange(opt);
                setIsOpen(false);
              }}
            >
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
