import { useState } from "react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navItems = ["Home", "Tourism", "Culture", "History", "Gallery"];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-surface-soft backdrop-blur-xl border-b border-soft">
      <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-xl font-medium tracking-[0.2em] uppercase text-base-color">
          Discover <span className="text-[var(--primary)] font-light">PK</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-12 text-xs font-medium uppercase tracking-[0.25em] text-muted-color">
          {navItems.map((item) => (
            <li 
              key={item} 
              className="relative py-2 hover:text-base-color transition-colors duration-300 cursor-pointer group"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-emerald-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out origin-left" />
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-full border border-soft bg-surface text-base-color hover:bg-surface-soft transition duration-300"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
          </button>

          {/* Mobile Toggle Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-base-color hover:text-primary transition"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-[0.16,1,0.3,1] ${
          menuOpen ? "max-h-[450px] opacity-100 border-b border-soft" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-6 px-8 pb-10 pt-4 bg-surface backdrop-blur-2xl text-xs font-medium uppercase tracking-[0.2em] text-muted-color">
          {navItems.map((item) => (
            <li key={item} className="hover:text-emerald-400 transition-colors cursor-pointer py-1">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;