"use client";
import React, { useState } from "react";
import FilterFlyout from "./components/FilterFlyout/FilterFlyout";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter } from "@fortawesome/free-solid-svg-icons";
import { useFilter } from "@/app/context/FilterContext";

const Filter = () => {
  const [open, setOpen] = useState(false);
  const { clearFilters } = useFilter();

  return (
    <>
      <div className="flex items-center gap-4">
        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition w-24 cursor-pointer flex items-center justify-center gap-2"
        >
          <FontAwesomeIcon icon={faFilter} className="text-sm" />
          <span>Filter</span>
        </button>
        <button
          onClick={clearFilters}
          className="text-gray-400 hover:text-gray-600 px-4 py-2 rounded transition w-fit cursor-pointer hover:bg-gray-300 flex items-center justify-center gap-2"
        >
          <FontAwesomeIcon icon={faFilter} className="text-sm" />
          <span>Clear Filter</span>
        </button>
      </div>

      <FilterFlyout open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default Filter;
