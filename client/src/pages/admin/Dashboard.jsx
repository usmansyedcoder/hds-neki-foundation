import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import API from "../../api/axios";
import {
  DollarSign,
  Users,
  Mail,
  Heart,
  ChevronRight,
  LayoutDashboard,
  CheckCircle,
  Clock,
} from "lucide-react";

export default function Dashboard() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({});

  useEffect(() => {
    if (!admin) return navigate("/admin/login");
    API.get("/donations/stats")
      .then((r) => setStats(r.data))
      .catch((err) => console.error("Failed to load stats", err));
  }, [admin, navigate]);

  const links = [
    {
      to: "/admin/programs",
      label: "Manage Programs",
      icon: LayoutDashboard,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      to: "/admin/news",
      label: "Manage News",
      icon: Mail,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      to: "/admin/donations",
      label: "View Donations",
      icon: Heart,
      color: "text-red-600",
      bg: "bg-red-50",
    },
    {
      to: "/admin/contacts",
      label: "Messages",
      icon: Mail,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      to: "/admin/volunteers",
      label: "Volunteers",
      icon: Users,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800">
            Admin Dashboard
          </h1>
          <p className="text-slate-500 mt-1">
            Welcome back,{" "}
            <span className="font-semibold text-brand-blue">{admin?.name}</span>
          </p>
        </div>
        <button
          onClick={() => {
            logout();
            navigate("/admin/login");
          }}
          className="px-5 py-2.5 bg-red-50 text-red-600 rounded-lg text-sm font-bold hover:bg-red-100 transition-colors w-fit"
        >
          Logout
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <p className="text-emerald-100 font-medium">Total Verified (PKR)</p>
            <DollarSign className="text-emerald-200" size={24} />
          </div>
          <p className="text-4xl font-extrabold mt-2">
            {stats.totalAmount || 0}
          </p>
        </div>

        <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <p className="text-amber-100 font-medium">Pending Requests</p>
            <Clock className="text-amber-200" size={24} />
          </div>
          <p className="text-4xl font-extrabold mt-2">
            {stats.pendingCount || 0}
          </p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <p className="text-blue-100 font-medium">Verified Donations</p>
            <CheckCircle className="text-blue-200" size={24} />
          </div>
          <p className="text-4xl font-extrabold mt-2">
            {stats.verifiedCount || 0}
          </p>
        </div>
      </div>

      {/* Quick Links */}
      <h2 className="text-xl font-bold text-slate-800 mb-4">Quick Actions</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="group flex items-center justify-between p-5 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-brand-blue transition-all"
          >
            <div className="flex items-center gap-4">
              <div
                className={`p-3 rounded-xl ${l.bg} ${l.color} group-hover:scale-110 transition-transform`}
              >
                <l.icon size={22} />
              </div>
              <span className="font-semibold text-slate-700 group-hover:text-brand-blue transition-colors">
                {l.label}
              </span>
            </div>
            <ChevronRight
              size={20}
              className="text-slate-300 group-hover:text-brand-blue transition-colors"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
