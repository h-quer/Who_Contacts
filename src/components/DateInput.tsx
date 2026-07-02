import React, { useState, useEffect } from 'react';

export interface DateInputProps {
  value: string;
  onChange: (v: string) => void;
}

export function DateInput({ value, onChange }: DateInputProps) {
  const parsedValue = React.useMemo(() => {
    if (!value) return '';
    const d = value.replace('T', '');
    if (/^\d{8}$/.test(d)) return `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}`;
    if (/^--\d{4}$/.test(d)) return `--${d.slice(2, 4)}-${d.slice(4, 6)}`;
    return d; 
  }, [value]);

  const [omitYear, setOmitYear] = useState(() => parsedValue.startsWith('--'));

  // Sync checkbox state if value changes externally
  useEffect(() => {
    if (parsedValue === '') {
      setOmitYear(false);
    } else {
      setOmitYear(parsedValue.startsWith('--'));
    }
  }, [parsedValue]);

  return (
    <div className="flex flex-col sm:flex-row w-full items-start sm:items-center gap-2">
      <input
        type="text"
        placeholder={omitYear ? "--MM-DD" : "YYYY-MM-DD"}
        value={parsedValue}
        onChange={(e) => {
          let val = e.target.value;
          if (val === '--') {
            setOmitYear(true);
          } else if (val === '') {
            setOmitYear(false);
            onChange('');
            return;
          } else {
            setOmitYear(val.startsWith('--'));
          }
          // Enforce basic characters for date
          val = val.replace(/[^\d\--]/g, '');
          onChange(val);
        }}
        className="w-full sm:flex-1 px-3 py-2 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-md focus:outline-none focus:ring-2 focus:ring-tardis font-mono"
      />
      <label className="flex items-center space-x-2 text-sm text-[var(--text-color)] whitespace-nowrap cursor-pointer shrink-0">
        <input
          type="checkbox"
          checked={omitYear}
          onChange={(e) => {
            const omit = e.target.checked;
            setOmitYear(omit);
            if (omit) {
              if (parsedValue && parsedValue.length >= 10 && !parsedValue.startsWith('--')) {
                onChange(`--${parsedValue.slice(5)}`);
              } else {
                onChange('--');
              }
            } else {
              if (parsedValue.startsWith('--') && parsedValue.length >= 6) {
                onChange(`${new Date().getFullYear()}-${parsedValue.slice(2)}`);
              } else {
                onChange('');
              }
            }
          }}
          className="rounded border-[var(--border-color)] text-tardis focus:ring-tardis"
        />
        <span>No year</span>
      </label>
    </div>
  );
}
