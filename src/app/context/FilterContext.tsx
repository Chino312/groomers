"use client"; // ONLY here

import React, { createContext, useContext, useState } from "react";

interface FilterContextType {
  selectedFilters: Record<string, string[]>;
  setSelectedFilters: React.Dispatch<
    React.SetStateAction<Record<string, string[]>>
  >;
  clearFilters: () => void;
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export const FilterProvider = ({ children }: { children: React.ReactNode }) => {
  const [selectedFilters, setSelectedFilters] = useState<
    Record<string, string[]>
  >({});

  const clearFilters = () => setSelectedFilters({});

  return (
    <FilterContext.Provider
      value={{ selectedFilters, setSelectedFilters, clearFilters }}
    >
      {children}
    </FilterContext.Provider>
  );
};

export const useFilter = () => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error("useFilter must be used within a FilterProvider");
  }
  return context;
};
