import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthContext } from '../contexts/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuthContext();

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white shadow-md"
    >
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-gray-800">
          BMI Calc
        </Link>
        <div className="flex space-x-4">
          <Link to="/" className="text-gray-800 hover:text-blue-500">
            Home
          </Link>
          {user ? (
            <>
              <Link to="/stats" className="text-gray-800 hover:text-blue-500">
                My Stats
              </Link>
              <button
                onClick={logout}
                className="text-gray-800 hover:text-blue-500"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-800 hover:text-blue-500">
                Login
              </Link>
              <Link
                to="/register"
                className="text-gray-800 hover:text-blue-500"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
