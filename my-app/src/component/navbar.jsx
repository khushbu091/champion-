import { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/2-removebg-preview.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-black text-white w-full h-[80px] flex items-center border-b border-yellow-400 shadow-lg">
      
      <div className="max-w-6xl mx-auto flex items-center justify-between w-full px-4">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src={logo}
            alt="logo"
            className="w-50 h-34 pt-3"
          />

        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <NavLink to="/" className={({ isActive }) =>
            isActive ? "text-yellow-400 border-b-2 border-yellow-400 pb-1" : "hover:text-yellow-400"
          }>Home</NavLink>

          <NavLink to="/about" className="hover:text-yellow-400">About</NavLink>
          <NavLink to="/blog" className="hover:text-yellow-400">Blog</NavLink>

          <NavLink to="/faq" className="hover:text-yellow-400">FAQ</NavLink>
          <NavLink to="/contact" className="hover:text-yellow-400">Contact</NavLink>
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button className="bg-yellow-400 text-black px-3 py-1 rounded-md text-sm font-semibold hover:bg-yellow-300">
            Login
          </button>
          <button className="bg-yellow-400 text-black px-3 py-1 rounded-md text-sm font-semibold hover:bg-yellow-300">
            Registration
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black px-4 pb-4 space-y-3 absolute top-[50px] left-0 w-full z-50">
          
          <NavLink to="/" className="block">Home</NavLink>
          <NavLink to="/about" className="block">About</NavLink>
          <NavLink to="/blog" className="block">Blog</NavLink>
          <NavLink to="/app" className="block">Champion Betting App</NavLink>
          <NavLink to="/id" className="block">Champion Book ID</NavLink>
          <NavLink to="/faq" className="block">FAQ</NavLink>
          <NavLink to="/contact" className="block">Contact</NavLink>

          <button className="w-full bg-yellow-400 text-black py-2 rounded-md">
            Login
          </button>
          <button className="w-full bg-yellow-400 text-black py-2 rounded-md">
            Registration
          </button>
        </div>
      )}
    </header>
  );
}

export default Navbar;