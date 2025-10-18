// app/context/SearchContext.tsx
"use client";
import React, {
  createContext,
  useState,
  useContext,
  ReactNode,
  useEffect,
} from "react";

interface Groomer {
  id: string;
  name: string;
  location: string;
  services: string[];
  rating: number;
}

interface SearchContextType {
  query: string;
  setQuery: (q: string) => void;
  results: Groomer[];
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const SearchProvider = ({ children }: { children: ReactNode }) => {
  const [query, setQuery] = useState("");
  const [groomer, setGroomer] = useState<Groomer[]>([]);

  useEffect(() => {
    fetch("/api/groomers")
      .then((res) => res.json())
      .then((data) => setGroomer(data));
  }, []);

  const filtered = groomer.filter(
    (groomer) =>
      groomer.name.toLowerCase().includes(query.toLowerCase()) ||
      groomer.location.toLowerCase().includes(query.toLowerCase()) ||
      groomer.services.some((service) =>
        service.toLowerCase().includes(query.toLowerCase())
      )
  );

  return (
    <SearchContext.Provider value={{ query, setQuery, results: filtered }}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context)
    throw new Error("useSearch must be used within a SearchProvider");
  return context;
};
