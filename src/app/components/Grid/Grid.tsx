"use client";
import React, { useState } from "react";
import Modal from "../Modal/Modal";

const Grid = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <button
        onClick={() => setOpen(true)}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer"
      >
        Information
      </button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={
          <>
            <div>
              "Welcome to
              <span className="text-2xl text-blue-800"> Groomer365 </span>
              App!"
            </div>
          </>
        }
        content={
          <>
            <p>
              This app is for dogs and dog lover alike! Here we offer grooming
              services from thousands of accredited services in your area. Click
              the main hamburger menu to find out more!
            </p>
          </>
        }
        leftBtnText="Close"
        rightBtnText="Explore Now"
      />
    </div>
  );
};

export default Grid;
