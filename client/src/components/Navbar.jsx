import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { Menu, X, Heart, LayoutDashboard } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/programs", label: "Programs" },
  { to: "/news", label: "News" },
  { to: "/volunteer", label: "Volunteer" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { admin } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* LOGO SECTION */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="HDS Neki Foundation Logo"
            className="w-12 h-12 object-contain"
            onError={(e) => {
              // Fallback if image isn't added yet
              e.target.style.display = "none";
              e.target.nextSibling.style.display = "flex";
            }}
          />
          {/* Fallback text circle */}
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-blue to-brand-green hidden items-center justify-center text-white font-bold">
            HDS
          </div>

          <div className="leading-tight">
            <p className="font-bold text-brand-blue text-lg">
              HDS Neki Foundation
            </p>
            <p className="text-xs text-slate-500 font-medium tracking-wide">
              Peshawar · Since 2020
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `text-sm font-medium ${
                  isActive
                    ? "text-brand-blue"
                    : "text-slate-600 hover:text-brand-blue"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}

          {admin && (
            <Link
              to="/admin"
              className="flex items-center gap-2 text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-full transition ml-2"
            >
              <LayoutDashboard size={16} /> Admin Dashboard
            </Link>
          )}

          <Link
            to="/donate"
            className="flex items-center gap-2 bg-brand-green text-white px-5 py-2 rounded-full font-semibold hover:bg-green-600 transition text-sm shadow-md hover:shadow-lg"
          >
            <Heart size={16} /> Donate
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t px-4 py-3 space-y-2">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block py-2 text-slate-700 font-medium"
            >
              {l.label}
            </NavLink>
          ))}

          {admin && (
            <Link
              to="/admin"
              onClick={() => setOpen(false)}
              className="block py-2 text-brand-blue font-bold"
            >
              Admin Dashboard
            </Link>
          )}

          <Link
            to="/donate"
            onClick={() => setOpen(false)}
            className="block text-center bg-brand-green text-white py-2 rounded-full mt-2 font-semibold"
          >
            Donate
          </Link>
        </div>
      )}
    </header>
  );
}
