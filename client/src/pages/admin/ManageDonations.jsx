import { useEffect, useState } from "react";
import API from "../../api/axios";
import { toast } from "react-toastify";
import { Check, X, Eye } from "lucide-react";

export default function ManageDonations() {
  const [donations, setDonations] = useState([]);

  const load = () => API.get("/donations").then((r) => setDonations(r.data));

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/donations/${id}`, { status });
      toast.success(`Donation ${status}`);
      load();
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Donation Requests</h1>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold">Donor</th>
              <th className="px-6 py-4 font-semibold">Contact</th>
              <th className="px-6 py-4 font-semibold">Amount</th>
              <th className="px-6 py-4 font-semibold">Method</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {donations.map((d) => (
              <tr key={d._id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="font-bold text-slate-800">{d.donorName}</p>
                  <p className="text-xs text-slate-500">
                    {d.transactionId || "No Txn ID"}
                  </p>
                </td>
                <td className="px-6 py-4 text-slate-600">
                  <p>{d.email}</p>
                  <p className="text-xs">{d.phone}</p>
                </td>
                <td className="px-6 py-4 font-bold text-slate-800">
                  PKR {d.amount}
                </td>
                <td className="px-6 py-4 text-slate-600">{d.paymentMethod}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      d.status === "verified"
                        ? "bg-green-100 text-green-700"
                        : d.status === "pending"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {d.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-2">
                    {d.status === "pending" && (
                      <>
                        <button
                          onClick={() => updateStatus(d._id, "verified")}
                          className="p-2 bg-green-100 text-green-700 hover:bg-green-200 rounded-lg transition-colors"
                          title="Approve"
                        >
                          <Check size={18} strokeWidth={3} />
                        </button>
                        <button
                          onClick={() => updateStatus(d._id, "rejected")}
                          className="p-2 bg-red-100 text-red-700 hover:bg-red-200 rounded-lg transition-colors"
                          title="Reject"
                        >
                          <X size={18} strokeWidth={3} />
                        </button>
                      </>
                    )}
                    {d.status !== "pending" && (
                      <span className="text-slate-400 text-xs italic">
                        Completed
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {donations.length === 0 && (
              <tr>
                <td
                  colSpan="6"
                  className="px-6 py-8 text-center text-slate-500"
                >
                  No donations found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
