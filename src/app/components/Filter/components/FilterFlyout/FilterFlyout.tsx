"use client";
import React from "react";
import Accordion from "../Accordion/Accordion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClose } from "@fortawesome/free-solid-svg-icons";

interface FilterFlyoutProps {
  open: boolean;
  onClose: () => void;
}

const FilterFlyout: React.FC<FilterFlyoutProps> = ({ open, onClose }) => {
  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-20 z-40"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 left-0 h-screen bg-white shadow-lg z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-[calc(0.5rem*47)]"
        } w-[calc(0.5rem*47)] max-w-sm`}
      >
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold">Filters</h2>
          <button
            className="text-gray-600 hover:text-gray-800 cursor-pointer"
            onClick={onClose}
          >
            <FontAwesomeIcon icon={faClose} />
          </button>
        </div>

        <div className="p-4 space-y-4 overflow-y-auto h-full">
          <Accordion
            onSelectFilter={() => onClose()}
            title="Location"
            options={["Chicago", "New York"]}
          />
          <Accordion
            onSelectFilter={() => onClose()}
            title="Services"
            options={["Bath", "Trim", "Full Groom", "Obedience Training"]}
          />
          <Accordion
            onSelectFilter={() => onClose()}
            title="Rating"
            options={["5 Stars", "4 Stars", "3 Stars"]}
          />
        </div>
      </div>
    </>
  );
};

export default FilterFlyout;
