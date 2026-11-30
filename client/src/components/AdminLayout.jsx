import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  LayoutDashboard,
  Briefcase,
  Newspaper,
  HeartHandshake,
  Users,
  MessageSquare,
  Menu,
  X,
} from "lucide-react";

export default function AdminLayout() {
  const { admin } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", path: "/admin", icon: LayoutDashboard, exact: true },
    { name: "Programs", path: "/admin/programs", icon: Briefcase },
    { name: "News & Articles", path: "/admin/news", icon: Newspaper },
    { name: "Donations", path: "/admin/donations", icon: HeartHandshake },
    { name: "Volunteers", path: "/admin/volunteers", icon: Users },
    { name: "Messages", path: "/admin/contacts", icon: MessageSquare },
  ];

  return (
    <div className="flex h-[calc(100vh-64px)] bg-slate-50 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-slate-300 transform transition-transform duration-300 ease-in-out flex flex-col pt-16 lg:pt-0
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0 lg:static"}
      `}
      >
        {/* Mobile Close Button (Hidden on Desktop) */}
        <div className="absolute top-4 right-4 lg:hidden">
          <button
            className="text-slate-400 hover:text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={24} />
          </button>
        </div>

        <div className="hidden lg:flex h-16 items-center px-6 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <div className="w-8 h-8 rounded-full bg-brand-green flex items-center justify-center">
              H
            </div>
            Admin Panel
          </div>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 mt-10 lg:mt-0">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.exact}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium
                ${
                  isActive
                    ? "bg-brand-blue text-white shadow-md"
                    : "hover:bg-slate-800 hover:text-white"
                }
              `}
            >
              <item.icon size={18} />
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Sidebar Footer / User Profile */}
        <div className="p-4 border-t border-slate-800 bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white font-bold">
              {admin?.name?.charAt(0) || "A"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {admin?.name}
              </p>
              <p className="text-xs text-slate-500 truncate">{admin?.email}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Top Header for Sidebar Toggle */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center px-4 lg:hidden shrink-0">
          <button
            className="text-slate-500 hover:text-slate-700 flex items-center gap-2 font-semibold"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} /> Admin Menu
          </button>
        </header>

        {/* Page Content (Renders the specific Admin Page) */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
