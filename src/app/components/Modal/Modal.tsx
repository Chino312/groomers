"use client";
import React, { useEffect, useState } from "react";
import Spinner from "../Spinner/Spinner";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClose } from "@fortawesome/free-solid-svg-icons";

interface ModalProps {
  open: boolean;
  title?: React.ReactNode;
  onClose: () => void;
  content?: React.ReactNode;
  rightBtnText?: React.ReactNode;
  leftBtnText?: React.ReactNode;
}

const Modal = ({
  open,
  title = "Modal Title",
  onClose,
  content,
  leftBtnText,
  rightBtnText,
}: ModalProps) => {
  const [loading, setLoading] = useState(false);

  // Close modal when pressing Esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!open) return null;

  const handleApply = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onClose();
    }, 2000);
  };
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40"
      onClick={onClose}
    >
      <motion.div
        className="bg-white rounded-lg shadow-lg w-[400px] p-6 relative z-50"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-semibold">{title}</h1>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-red-400 text-2xl leading-none cursor-pointer"
          >
            <FontAwesomeIcon icon={faClose} />
          </button>
        </div>

        {/* Content */}
        <div className="mb-6 min-h-[120px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center justify-center py-6"
              >
                <Spinner />
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.1, duration: 0.2 }}
                  className="mt-3 text-gray-600"
                >
                  Loading...
                </motion.p>
              </motion.div>
            ) : (
              <motion.div
                key="content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {content}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        {!loading && (
          <div className="flex justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer"
            >
              {leftBtnText}
            </button>
            <button
              disabled={loading}
              onClick={handleApply}
              className={`px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 cursor-pointer ${
                loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {rightBtnText}
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Modal;
