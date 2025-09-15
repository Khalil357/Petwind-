import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md border-b border-yellow-400/20 px-6 md:px-12 lg:px-24 py-4 flex justify-between items-center z-50">
      {/* Logo */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="text-2xl font-black"
      >
        <span className="text-white">Py</span>
        <span className="text-yellow-400">Data</span>
        <span className="text-white ml-1">Tanzania</span>
      </motion.div>

      {/* Desktop Menu */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="hidden md:flex space-x-8"
      >
        <Link 
          to="/" 
          className="text-white hover:text-yellow-400 font-medium transition-colors duration-300 relative group"
        >
          Home
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
        </Link>
        <Link 
          to="/about" 
          className="text-white hover:text-yellow-400 font-medium transition-colors duration-300 relative group"
        >
          About
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
        </Link>
        <Link 
          to="/schedule" 
          className="text-white hover:text-yellow-400 font-medium transition-colors duration-300 relative group"
        >
          Schedule
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
        </Link>
        <Link 
          to="/speakers" 
          className="text-white hover:text-yellow-400 font-medium transition-colors duration-300 relative group"
        >
          Speakers
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
        </Link>
        <Link 
          to="/sponsors" 
          className="text-white hover:text-yellow-400 font-medium transition-colors duration-300 relative group"
        >
          Sponsors
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
        </Link>
        <Link 
          to="/contact" 
          className="text-white hover:text-yellow-400 font-medium transition-colors duration-300 relative group"
        >
          Contact
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
        </Link>
      </motion.div>

      {/* Mobile Menu Button */}
      <motion.button 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="md:hidden text-white text-2xl relative z-50"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <motion.div
          animate={{ rotate: menuOpen ? 90 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {menuOpen ? "✕" : "☰"}
        </motion.div>
      </motion.button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-md border-b border-yellow-400/20 flex flex-col items-center py-8 space-y-6 md:hidden"
          >
            <Link 
              to="/" 
              onClick={() => setMenuOpen(false)} 
              className="text-white hover:text-yellow-400 font-medium text-lg transition-colors duration-300"
            >
              Home
            </Link>
            <Link 
              to="/about" 
              onClick={() => setMenuOpen(false)} 
              className="text-white hover:text-yellow-400 font-medium text-lg transition-colors duration-300"
            >
              About
            </Link>
            <Link 
              to="/schedule" 
              onClick={() => setMenuOpen(false)} 
              className="text-white hover:text-yellow-400 font-medium text-lg transition-colors duration-300"
            >
              Schedule
            </Link>
            <Link 
              to="/speakers" 
              onClick={() => setMenuOpen(false)} 
              className="text-white hover:text-yellow-400 font-medium text-lg transition-colors duration-300"
            >
              Speakers
            </Link>
            <Link 
              to="/sponsors" 
              onClick={() => setMenuOpen(false)} 
              className="text-white hover:text-yellow-400 font-medium text-lg transition-colors duration-300"
            >
              Sponsors
            </Link>
            <Link 
              to="/contact" 
              onClick={() => setMenuOpen(false)} 
              className="text-white hover:text-yellow-400 font-medium text-lg transition-colors duration-300"
            >
              Contact
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
