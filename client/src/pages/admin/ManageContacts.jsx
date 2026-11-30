import { useEffect, useState } from "react";
import API from "../../api/axios";
import { Mail, Phone, Calendar, CheckCircle } from "lucide-react";
import { toast } from "react-toastify";

export default function ManageContacts() {
  const [items, setItems] = useState([]);
  const load = () => API.get("/contacts").then((r) => setItems(r.data));

  useEffect(() => {
    load();
  }, []);

  const markRead = async (id) => {
    try {
      await API.put(`/contacts/${id}`, {});
      toast.success("Marked as read");
      load();
    } catch (err) {
      toast.error("Error updating message");
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Contact Messages</h1>
      </div>

      <div className="space-y-4">
        {items.map((c) => (
          <div
            key={c._id}
            className={`bg-white border rounded-2xl p-6 shadow-sm ${c.read ? "border-slate-200 opacity-70" : "border-brand-blue/30 ring-1 ring-brand-blue/10"}`}
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4 border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-bold text-slate-800 text-lg">
                  {c.subject}
                </h3>
                <p className="text-sm text-slate-500 mt-1 flex items-center gap-2">
                  From:{" "}
                  <span className="font-medium text-slate-700">{c.name}</span>
                </p>
              </div>

              {!c.read ? (
                <button
                  onClick={() => markRead(c._id)}
                  className="flex items-center gap-2 px-4 py-2 bg-brand-blue text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
                >
                  <CheckCircle size={16} /> Mark as Read
                </button>
              ) : (
                <span className="flex items-center gap-1 text-sm text-green-600 font-medium bg-green-50 px-3 py-1 rounded-full">
                  <CheckCircle size={16} /> Read
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-slate-600 mb-4 bg-slate-50 p-3 rounded-lg">
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-slate-400" /> {c.email}
              </div>
              {c.phone && (
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-slate-400" /> {c.phone}
                </div>
              )}
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-slate-400" />{" "}
                {new Date(c.createdAt).toLocaleDateString()}
              </div>
            </div>

            <p className="text-slate-700 whitespace-pre-wrap">{c.message}</p>
          </div>
        ))}
        {items.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 border-dashed">
            <Mail size={40} className="mx-auto text-slate-300 mb-3" />
            <p className="text-slate-500 font-medium">No messages yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
