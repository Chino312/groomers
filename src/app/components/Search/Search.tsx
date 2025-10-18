"use client";
import React from "react";
import { useSearch } from "@/app/context/SearchContext";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Search = () => {
  const { query, setQuery } = useSearch();

  return (
    <div className="flex items-center space-x-2">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
        className="w-150 border rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <FontAwesomeIcon icon={faSearch} className="relative right-8" />
    </div>
  );
};

export default Search;
