import { Link, NavLink, useLocation } from "react-router-dom";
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
  const location = useLocation();

  // Check if we are currently inside the admin dashboard
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-2 md:py-3 flex items-center justify-between">
        {/* LOGO SECTION - Hidden when on Admin Routes */}
        {!isAdminRoute ? (
          <Link to="/" className="flex items-center gap-2 md:gap-3 z-50">
            <img
              src="/logo.png"
              alt="HDS Logo"
              className="w-10 h-10 md:w-12 md:h-12 object-contain"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "flex";
              }}
            />
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-blue to-brand-green hidden items-center justify-center text-white font-bold text-sm">
              HDS
            </div>

            <div className="leading-tight">
              <p className="font-bold text-brand-blue text-sm md:text-lg truncate max-w-[150px] md:max-w-none">
                HDS Neki Foundation
              </p>
              <p className="text-[10px] md:text-xs text-slate-500 font-medium tracking-wide">
                Peshawar · Since 2020
              </p>
            </div>
          </Link>
        ) : (
          // Empty div to keep the flexbox spacing correct when logo is hidden
          <div></div>
        )}

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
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
        <button
          className="lg:hidden p-2 text-slate-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-white border-t shadow-xl transition-all duration-300 ${open ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"}`}
      >
        <div className="px-4 py-4 space-y-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-slate-700 font-medium hover:bg-slate-50"
            >
              {l.label}
            </NavLink>
          ))}

          {admin && (
            <NavLink
              to="/admin"
              onClick={() => setOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-brand-blue font-bold bg-blue-50 mt-2"
            >
              <LayoutDashboard size={16} className="inline mr-2" />
              Admin Dashboard
            </NavLink>
          )}

          <Link
            to="/donate"
            onClick={() => setOpen(false)}
            className="block text-center bg-brand-green text-white py-3 rounded-xl mt-3 font-semibold shadow-md"
          >
            Donate Now
          </Link>
        </div>
      </div>
    </header>
  );
}
