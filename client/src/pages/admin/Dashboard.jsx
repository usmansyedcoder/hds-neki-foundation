import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import API from "../../api/axios";
import { DollarSign, Users, Mail, Heart, ChevronRight } from "lucide-react";

export default function Dashboard() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({});

  useEffect(() => {
    if (!admin) return navigate("/admin/login");

    // Fetch stats safely
    API.get("/donations/stats")
      .then((r) => setStats(r.data))
      .catch((err) => console.error("Failed to load stats", err));
  }, [admin, navigate]);

  const cards = [
    {
      label: "Total Verified (PKR)",
      value: stats.totalAmount || 0,
      icon: DollarSign,
      color: "text-brand-green",
    },
    {
      label: "Pending Donations",
      value: stats.pendingCount || 0,
      icon: Heart,
      color: "text-yellow-600",
    },
    {
      label: "Verified Donations",
      value: stats.verifiedCount || 0,
      icon: Users,
      color: "text-brand-blue",
    },
  ];

  const links = [
    { to: "/admin/programs", label: "Manage Programs" },
    { to: "/admin/news", label: "Manage News" },
    { to: "/admin/donations", label: "View Donations" },
    { to: "/admin/contacts", label: "Messages" },
    { to: "/admin/volunteers", label: "Volunteers" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand-blue">
            Admin Dashboard
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Welcome back, {admin?.name}
          </p>
        </div>
        <button
          onClick={() => {
            logout();
            navigate("/admin/login");
          }}
          className="px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-semibold hover:bg-red-100 transition-colors w-fit"
        >
          Logout
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        {cards.map((c) => (
          <div key={c.label} className="card p-6 border border-slate-100">
            <div className="flex items-center justify-between">
              <c.icon className={c.color} size={28} />
            </div>
            <p className="text-3xl font-extrabold mt-4 text-slate-800">
              {c.value}
            </p>
            <p className="text-sm text-slate-500 font-medium mt-1">{c.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Links */}
      <h2 className="text-xl font-bold text-slate-800 mb-4">Quick Actions</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="group flex items-center justify-between p-5 bg-white rounded-xl border border-slate-200 shadow-sm hover:border-brand-blue hover:shadow-md transition-all"
          >
            <span className="font-semibold text-slate-700 group-hover:text-brand-blue transition-colors">
              {l.label}
            </span>
            <ChevronRight
              size={20}
              className="text-slate-400 group-hover:text-brand-blue transition-colors"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
