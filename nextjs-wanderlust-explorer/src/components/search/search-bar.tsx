"use client";

import type { ChangeEvent } from "react";

type SearchBarProps = {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
};

export function SearchBar({
  placeholder = "Buscar",
  value,
  onChange,
}: SearchBarProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.(event.target.value);
  };

  return (
    <div className="flex items-center rounded-full border border-stone-200 bg-white px-3 py-2 shadow-sm">
      <span className="mr-2 text-stone-500" aria-hidden>
        ⌕
      </span>
      <input
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        className="w-full bg-transparent text-sm text-stone-900 placeholder:text-stone-500 focus:outline-none"
      />
    </div>
  );
}
