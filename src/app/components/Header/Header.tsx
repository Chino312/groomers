"use client";
import React, { useState } from "react";
import { useAuth } from "@/app/context/AuthContext";
import {
  faPaw,
  faShoppingCart,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Search from "../Search/Search";
import Link from "next/link";
import SignInModal from "../Modal/components/SigninModal";
import RegisterModal from "../Modal/components/RegisterModal";

const Header = () => {
  const [showSignIn, setShowSignIn] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const { user, logout } = useAuth();

  return (
    <header className="h-12 w-full flex items-center justify-between px-4 bg-white shadow-md sticky top-0 z-50">
      {/* Logo */}
      <Link className="flex items-center space-x-2 cursor-pointer" href="/">
        <div className="text-xl font-bold">
          <span className="text-red-500">G</span>rROOMERS
        </div>
        <div>
          <FontAwesomeIcon icon={faPaw} className="text-red-500" />
        </div>
      </Link>

      {/* Search Input */}
      <div className="flex justify-center items-center">
        <Search />
      </div>

      {/* Profile & Cart */}
      <div className="flex items-center space-x-4">
        {!user ? (
          <div className="flex items-center space-x-2">
            <FontAwesomeIcon
              icon={faUser}
              className="cursor-pointer"
              onClick={() => setShowSignIn(true)}
            />
            <button
              onClick={() => setShowRegister(true)}
              className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
            >
              Sign Up
            </button>
          </div>
        ) : (
          <div className="flex items-center space-x-2">
            <span>Hello, {user?.email?.split("@")[0]}</span>
            <button
              className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-300"
              onClick={logout}
            >
              Logout
            </button>
          </div>
        )}

        {/* Cart icon as a separate flex item */}
        <FontAwesomeIcon icon={faShoppingCart} className="cursor-pointer" />

        {/* Modals */}
        {showSignIn && <SignInModal onClose={() => setShowSignIn(false)} />}
        {showRegister && (
          <RegisterModal onClose={() => setShowRegister(false)} />
        )}
      </div>
    </header>
  );
};

export default Header;
