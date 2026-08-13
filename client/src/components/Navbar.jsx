import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-blue-900/70 backdrop-blur-lg shadow-lg border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-white drop-shadow-sm">
              RationSetu
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link to="/" className="text-white/80 hover:text-white hover:bg-white/10 px-3 py-2 rounded-md text-sm font-medium transition duration-150">Home</Link>
              <Link to="/features" className="text-white/80 hover:text-white hover:bg-white/10 px-3 py-2 rounded-md text-sm font-medium transition duration-150">Features</Link>
              <Link to="/about" className="text-white/80 hover:text-white hover:bg-white/10 px-3 py-2 rounded-md text-sm font-medium transition duration-150">About</Link>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="flex items-center space-x-2">
              <Link to="/login" className="bg-white text-blue-900 hover:bg-blue-50 px-4 py-2 rounded-md text-sm font-medium transition duration-150">Login</Link>
              <Link to="/register" className="border border-white/60 text-white hover:bg-white/15 px-4 py-2 rounded-md text-sm font-medium transition duration-150">Register</Link>
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} type="button" className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-blue-800 focus:ring-white">
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-blue-900/80 backdrop-blur-lg border-t border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="text-white/80 hover:text-white hover:bg-white/10 block px-3 py-2 rounded-md text-base font-medium transition duration-150">Home</Link>
            <Link to="/features" className="text-white/80 hover:text-white hover:bg-white/10 block px-3 py-2 rounded-md text-base font-medium transition duration-150">Features</Link>
            <Link to="/about" className="text-white/80 hover:text-white hover:bg-white/10 block px-3 py-2 rounded-md text-base font-medium transition duration-150">About</Link>
          </div>
          <div className="pt-4 pb-3 border-t border-white/10">
            <div className="px-2 space-y-1">
              <Link to="/login" className="block bg-white text-blue-900 hover:bg-blue-50 px-3 py-2 rounded-md text-base font-medium transition duration-150">Login</Link>
              <Link to="/register" className="block border border-white/60 text-white hover:bg-white/15 px-3 py-2 rounded-md text-base font-medium transition duration-150">Register</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
