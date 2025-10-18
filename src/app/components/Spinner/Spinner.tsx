"use client";
import React from "react";
import { motion } from "framer-motion";

const Spinner = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.3 }}
    className="w-8 h-8 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"
  />
);

export default Spinner;
