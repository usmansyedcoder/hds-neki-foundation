import { useEffect, useState } from "react";
import API from "../../api/axios";
import { toast } from "react-toastify";
import { Trash2, Upload } from "lucide-react";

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
  const [imageFile, setImageFile] = useState(null);

  const load = () => API.get("/programs/all").then((r) => setItems(r.data));
  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.keys(form).forEach((key) => formData.append(key, form[key]));
      if (imageFile) formData.append("image", imageFile);

      const slug =
        form.slug ||
        form.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
      formData.set("slug", slug);

      await API.post("/programs", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Program added");
      setForm(emptyForm);
      setImageFile(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this program?")) return;
    await API.delete(`/programs/${id}`);
    toast.success("Deleted");
    load();
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">
        Manage Programs
      </h1>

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
              Title <span className="text-red-500">*</span>
            </label>
            <input
              className="input"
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
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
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
              Icon
            </label>
            <input
              className="input"
              value={form.icon}
              onChange={(e) => setForm({ ...form, icon: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Order
            </label>
            <input
              className="input"
              type="number"
              value={form.order}
              onChange={(e) => setForm({ ...form, order: +e.target.value })}
            />
          </div>
        </div>

        <div className="mb-6 p-4 border-2 border-dashed border-slate-300 rounded-xl bg-slate-50">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Upload Image
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files[0])}
            className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-brand-blue file:text-white"
          />
        </div>

        <button className="btn-primary flex items-center gap-2">
          <Upload size={18} /> Add Program
        </button>
      </form>

      <div className="space-y-3">
        {items.map((p) => (
          <div
            key={p._id}
            className="bg-white border border-slate-200 rounded-xl p-4 flex justify-between items-center"
          >
            <div className="flex items-center gap-4">
              {p.image && (
                <img
                  src={p.image}
                  alt="cover"
                  className="w-12 h-12 rounded object-cover"
                />
              )}
              <div>
                <p className="font-bold text-slate-800">{p.title}</p>
                <p className="text-xs text-slate-500">{p.category}</p>
              </div>
            </div>
            <button
              onClick={() => remove(p._id)}
              className="p-2 bg-red-50 text-red-600 rounded-lg"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
