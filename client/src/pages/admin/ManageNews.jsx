import { useEffect, useState } from "react";
import API from "../../api/axios";
import { toast } from "react-toastify";
import { Trash2 } from "lucide-react";

const empty = { title: "", slug: "", excerpt: "", content: "" };

export default function ManageNews() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);

  const load = () => API.get("/news/all").then((r) => setItems(r.data));
  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/news", form);
      toast.success("News published successfully");
      setForm(empty);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this article?")) return;
    await API.delete(`/news/${id}`);
    toast.success("Article deleted");
    load();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Manage News</h1>

      {/* Add Form */}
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
              Article Title <span className="text-red-500">*</span>
            </label>
            <input
              className="input"
              placeholder="e.g. Ramazan 2025 Ration Distribution"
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
            Short Excerpt <span className="text-red-500">*</span>
          </label>
          <textarea
            className="input"
            rows="2"
            placeholder="A brief summary of the article..."
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Full Content (HTML Allowed) <span className="text-red-500">*</span>
          </label>
          <textarea
            className="input font-mono text-sm"
            rows="6"
            placeholder="<p>Write your article content here...</p>"
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            required
          />
        </div>

        <button className="btn-primary w-full md:w-auto px-8">
          Publish Article
        </button>
      </form>

      {/* List */}
      <div className="space-y-3">
        {items.map((n) => (
          <div
            key={n._id}
            className="bg-white border border-slate-200 rounded-xl p-4 flex justify-between items-center shadow-sm hover:shadow-md transition-shadow"
          >
            <div>
              <p className="font-bold text-slate-800">{n.title}</p>
              <p className="text-xs text-slate-500 mt-1">
                Published: {new Date(n.createdAt).toLocaleDateString()}
              </p>
            </div>
            <button
              onClick={() => remove(n._id)}
              className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
              title="Delete Article"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
        {items.length === 0 && (
          <p className="text-slate-500 text-center py-4">
            No news articles found.
          </p>
        )}
      </div>
    </div>
  );
}
