
import React from 'react';
import { Option } from '../types';

interface DropdownProps<T extends string> {
  label: string;
  value: T;
  onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  options: Option<T>[];
}

const Dropdown = <T extends string>({ label, value, onChange, options }: DropdownProps<T>) => {
  return (
    <div className="relative">
      <label className="absolute -top-2 left-2 inline-block bg-card px-1 text-xs font-medium text-muted-foreground z-10">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={onChange}
          className="w-full appearance-none bg-background border border-border rounded-md py-2.5 px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-input transition-shadow hover:bg-muted/50 cursor-pointer"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value} className="bg-popover text-popover-foreground">
              {option.label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground">
           <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
           </svg>
        </div>
      </div>
    </div>
  );
};

export default Dropdown;
