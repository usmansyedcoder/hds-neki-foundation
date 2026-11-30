import { useEffect, useState } from "react";
import API from "../../api/axios";
import { toast } from "react-toastify";
import { Trash2, Upload } from "lucide-react";

const empty = { title: "", slug: "", excerpt: "", content: "" };

export default function ManageNews() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [imageFile, setImageFile] = useState(null);

  const load = () => API.get("/news/all").then((r) => setItems(r.data));
  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.keys(form).forEach((key) => formData.append(key, form[key]));
      if (imageFile) formData.append("image", imageFile);

      await API.post("/news", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("News published");
      setForm(empty);
      setImageFile(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this article?")) return;
    await API.delete(`/news/${id}`);
    load();
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Manage News</h1>

      <form
        onSubmit={submit}
        className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-10"
      >
        <h2 className="text-lg font-semibold text-slate-700 mb-4">
          Publish New Article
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
            Excerpt <span className="text-red-500">*</span>
          </label>
          <textarea
            className="input"
            rows="2"
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Content (HTML) <span className="text-red-500">*</span>
          </label>
          <textarea
            className="input font-mono text-sm"
            rows="5"
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            required
          />
        </div>

        <div className="mb-6 p-4 border-2 border-dashed border-slate-300 rounded-xl bg-slate-50">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Upload Cover Image
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files[0])}
            className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-brand-blue file:text-white"
          />
        </div>

        <button className="btn-primary flex items-center gap-2">
          <Upload size={18} /> Publish Article
        </button>
      </form>

      <div className="space-y-3">
        {items.map((n) => (
          <div
            key={n._id}
            className="bg-white border border-slate-200 rounded-xl p-4 flex justify-between items-center"
          >
            <div className="flex items-center gap-4">
              {n.image && (
                <img
                  src={n.image}
                  alt="cover"
                  className="w-12 h-12 rounded object-cover"
                />
              )}
              <div>
                <p className="font-bold text-slate-800">{n.title}</p>
                <p className="text-xs text-slate-500">
                  {new Date(n.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            <button
              onClick={() => remove(n._id)}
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
