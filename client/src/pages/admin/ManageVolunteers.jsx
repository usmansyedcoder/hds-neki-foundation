import { useEffect, useState } from "react";
import API from "../../api/axios";
import { toast } from "react-toastify";
import { Check, X } from "lucide-react";

export default function ManageVolunteers() {
  const [items, setItems] = useState([]);

  const load = () => API.get("/volunteers").then((r) => setItems(r.data));

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/volunteers/${id}`, { status });
      toast.success(`Volunteer ${status}`);
      load();
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800">
          Volunteer Applications
        </h1>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold">Applicant</th>
              <th className="px-6 py-4 font-semibold">Skills</th>
              <th className="px-6 py-4 font-semibold">Availability</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((v) => (
              <tr key={v._id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="font-bold text-slate-800">{v.name}</p>
                  <p className="text-xs text-slate-500">
                    {v.email} | {v.phone}
                  </p>
                  <p className="text-xs text-slate-400">{v.city}</p>
                </td>
                <td className="px-6 py-4 text-slate-600 max-w-[200px] truncate">
                  {v.skills || "None specified"}
                </td>
                <td className="px-6 py-4 text-slate-600">
                  <span className="bg-slate-100 px-2 py-1 rounded text-xs">
                    {v.availability}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      v.status === "approved"
                        ? "bg-green-100 text-green-700"
                        : v.status === "pending"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {v.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-2">
                    {v.status === "pending" && (
                      <>
                        <button
                          onClick={() => updateStatus(v._id, "approved")}
                          className="p-2 bg-green-100 text-green-700 hover:bg-green-200 rounded-lg transition-colors"
                          title="Approve"
                        >
                          <Check size={18} strokeWidth={3} />
                        </button>
                        <button
                          onClick={() => updateStatus(v._id, "rejected")}
                          className="p-2 bg-red-100 text-red-700 hover:bg-red-200 rounded-lg transition-colors"
                          title="Reject"
                        >
                          <X size={18} strokeWidth={3} />
                        </button>
                      </>
                    )}
                    {v.status !== "pending" && (
                      <span className="text-slate-400 text-xs italic">
                        Reviewed
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="px-6 py-8 text-center text-slate-500"
                >
                  No volunteer applications found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
