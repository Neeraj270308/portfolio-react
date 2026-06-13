import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/70 border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>

          <h1 className="font-mono text-xl md:text-2xl font-bold">
            {"Neeraj Portfolio"}
          </h1>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-zinc-300 font-medium">
          <li>
            <a href="#home" className="hover:text-emerald-400 transition">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-emerald-400 transition">
              About
            </a>
          </li>

          <li>
            <a href="#skills" className="hover:text-emerald-400 transition">
              Skills
            </a>
          </li>

          <li>
            <a href="#projects" className="hover:text-emerald-400 transition">
              Projects
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-emerald-400 transition">
              Contact
            </a>
          </li>
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-zinc-950 border-t border-zinc-800">
          <ul className="flex flex-col p-4 gap-4 text-zinc-300">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;