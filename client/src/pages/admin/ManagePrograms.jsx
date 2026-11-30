import { useEffect, useState } from "react";
import API from "../../api/axios";
import { toast } from "react-toastify";
import { Trash2 } from "lucide-react";

const emptyForm = {
  title: "",
  slug: "",
  description: "",
  category: "Education",
  icon: "Heart",
  order: 0,
};

export default function ManagePrograms() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);

  const load = () => API.get("/programs/all").then((r) => setItems(r.data));
  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const slug =
        form.slug ||
        form.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
      await API.post("/programs", { ...form, slug });
      toast.success("Program added successfully");
      setForm(emptyForm);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Are you sure you want to delete this program?"))
      return;
    await API.delete(`/programs/${id}`);
    toast.success("Program deleted");
    load();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">
        Manage Programs
      </h1>

      {/* Add Form */}
      <form
        onSubmit={submit}
        className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-10"
      >
        <h2 className="text-lg font-semibold text-slate-700 mb-4">
          Add New Program
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Program Title <span className="text-red-500">*</span>
            </label>
            <input
              className="input"
              placeholder="e.g. Free Education"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Slug (Optional)
            </label>
            <input
              className="input"
              placeholder="Auto-generated if left blank"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            className="input"
            rows="3"
            placeholder="Describe the program..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Category
            </label>
            <select
              className="input"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              {[
                "Education",
                "Food Assistance",
                "Humanitarian",
                "Community Welfare",
                "Ramazan",
                "Religious",
                "Other",
              ].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Lucide Icon Name
            </label>
            <input
              className="input"
              placeholder="e.g. Heart, BookOpen"
              value={form.icon}
              onChange={(e) => setForm({ ...form, icon: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Display Order
            </label>
            <input
              className="input"
              type="number"
              placeholder="0"
              value={form.order}
              onChange={(e) => setForm({ ...form, order: +e.target.value })}
            />
          </div>
        </div>

        <button className="btn-primary w-full md:w-auto px-8">
          Add Program
        </button>
      </form>

      {/* List */}
      <div className="space-y-3">
        {items.map((p) => (
          <div
            key={p._id}
            className="bg-white border border-slate-200 rounded-xl p-4 flex justify-between items-center shadow-sm hover:shadow-md transition-shadow"
          >
            <div>
              <p className="font-bold text-slate-800">{p.title}</p>
              <p className="text-xs text-slate-500 mt-1">
                Category: {p.category} <span className="mx-2">•</span> Slug:{" "}
                {p.slug}
              </p>
            </div>
            <button
              onClick={() => remove(p._id)}
              className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
              title="Delete Program"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
        {items.length === 0 && (
          <p className="text-slate-500 text-center py-4">No programs found.</p>
        )}
      </div>
    </div>
  );
}
