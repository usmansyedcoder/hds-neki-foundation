import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import API from "../../api/axios";
import { useNavigate, Link } from "react-router-dom"; // <-- Imported useNavigate
import {
  DollarSign,
  Heart,
  ArrowUpRight,
  CheckCircle,
  Clock,
  LogOut, // <-- Imported LogOut icon
} from "lucide-react";

export default function Dashboard() {
  const { logout } = useAuth(); // <-- Added logout from context
  const navigate = useNavigate(); // <-- Initialize navigate
  const [stats, setStats] = useState({});

  useEffect(() => {
    API.get("/donations/stats")
      .then((r) => setStats(r.data))
      .catch((err) => console.error("Failed to load stats", err));
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  const statCards = [
    {
      title: "Total Verified Funds",
      value: `PKR ${stats.totalAmount || 0}`,
      icon: DollarSign,
      color: "bg-emerald-500",
      bg: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Pending Donations",
      value: stats.pendingCount || 0,
      icon: Clock,
      color: "bg-amber-500",
      bg: "bg-amber-50 text-amber-600",
    },
    {
      title: "Verified Donations",
      value: stats.verifiedCount || 0,
      icon: CheckCircle,
      color: "bg-blue-500",
      bg: "bg-blue-50 text-blue-600",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-brand-blue to-blue-900 rounded-2xl p-8 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome back!</h1>
          <p className="text-blue-100">
            Here is what's happening with HDS Neki Foundation today.
          </p>
        </div>

        {/* LOGOUT BUTTON */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-white/10 hover:bg-red-500 hover:text-white text-red-100 px-5 py-2.5 rounded-full font-semibold transition-all border border-white/20 hover:border-red-500"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((card, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center gap-4"
          >
            <div
              className={`w-14 h-14 rounded-xl flex items-center justify-center ${card.bg}`}
            >
              <card.icon size={28} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{card.title}</p>
              <p className="text-2xl font-extrabold text-slate-800">
                {card.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity / Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-800">Quick Actions</h3>
          </div>
          <div className="space-y-3">
            <Link
              to="/admin/donations"
              className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 border border-slate-100 transition-colors group"
            >
              <span className="font-medium text-slate-700 group-hover:text-brand-blue">
                Review Pending Donations
              </span>
              <ArrowUpRight
                size={16}
                className="text-slate-400 group-hover:text-brand-blue"
              />
            </Link>
            <Link
              to="/admin/volunteers"
              className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 border border-slate-100 transition-colors group"
            >
              <span className="font-medium text-slate-700 group-hover:text-brand-blue">
                Approve Volunteer Applications
              </span>
              <ArrowUpRight
                size={16}
                className="text-slate-400 group-hover:text-brand-blue"
              />
            </Link>
            <Link
              to="/admin/contacts"
              className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 border border-slate-100 transition-colors group"
            >
              <span className="font-medium text-slate-700 group-hover:text-brand-blue">
                Read Contact Messages
              </span>
              <ArrowUpRight
                size={16}
                className="text-slate-400 group-hover:text-brand-blue"
              />
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-brand-green/10 text-brand-green rounded-full flex items-center justify-center mb-3">
            <Heart size={32} />
          </div>
          <h3 className="font-bold text-slate-800">HDS Neki Foundation</h3>
          <p className="text-sm text-slate-500 mt-1 max-w-xs">
            Serving communities in Peshawar and Khyber Pakhtunkhwa since 2020.
          </p>
        </div>
      </div>
    </div>
  );
}
