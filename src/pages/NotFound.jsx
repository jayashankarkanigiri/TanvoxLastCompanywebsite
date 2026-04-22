import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#f8fafc] text-center px-6">
      
      <h1 className="text-6xl font-black text-[#1a12ba] mb-4">404</h1>

      <h2 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">
        Page Not Found
      </h2>

      <p className="text-gray-600 mb-8 max-w-md">
        The page you are looking for doesn’t exist or has been moved.
      </p>

      <Link
        to="/"
        className="px-6 py-3 bg-gradient-to-r from-[#1a12ba] to-[#ba3131] text-white rounded-xl font-bold hover:opacity-90 transition"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;