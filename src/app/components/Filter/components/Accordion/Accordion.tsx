"use client";
import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { useFilter } from "../../../../context/FilterContext"; // make sure path is correct

interface AccordionProps {
  title: string;
  options: string[];
  onSelectFilter?: () => void;
}

const Accordion: React.FC<AccordionProps> = ({
  title,
  options,
  onSelectFilter,
}) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const { selectedFilters, setSelectedFilters } = useFilter();

  // Initialize selected state from context (optional, keeps selection if flyout is reopened)
  useEffect(() => {
    if (selectedFilters[title]) {
      setSelected(selectedFilters[title]);
    }
  }, [selectedFilters, title]);

  const toggleOption = (option: string) => {
    setSelected((prev) =>
      prev.includes(option)
        ? prev.filter((o) => o !== option)
        : [...prev, option]
    );
  };

  const handleSelectFilter = () => {
    setSelectedFilters((prev: Record<string, string[]>) => ({
      ...prev,
      [title]: selected,
    }));
    setOpen(false); // close this accordion
    if (onSelectFilter) onSelectFilter();
    console.log("Selected Filters:", { ...selectedFilters, [title]: selected });
  };

  const handleClear = () => {
    setSelected([]); // clear local state
    setSelectedFilters((prev: Record<string, string[]>) => ({
      ...prev,
      [title]: [], // clear this category in context
    }));
  };

  return (
    <div className="border rounded">
      <button
        className="flex justify-between items-center w-full p-3 text-left font-semibold"
        onClick={() => setOpen(!open)}
      >
        {title}
        <FontAwesomeIcon
          icon={faChevronDown}
          className={`transition-transform duration-200 cursor-pointer ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <>
          <div className="p-3 flex flex-col space-y-2">
            {options.map((opt) => (
              <label key={opt} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={selected.includes(opt)}
                  onChange={() => toggleOption(opt)}
                  className="accent-blue-600"
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
          <div className="flex justify-between p-3 border-t">
            <button
              onClick={handleSelectFilter}
              className="bg-blue-700 p-2 rounded-2xl text-white hover:bg-blue-800 transition cursor-pointer w-25"
            >
              Select Filter
            </button>
            <button
              onClick={handleClear}
              className="p-2 rounded-2xl text-black hover:bg-gray-100 transition cursor-pointer w-25 opacity-70"
            >
              Clear
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Accordion;
