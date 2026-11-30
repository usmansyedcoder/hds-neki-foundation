import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api/axios";

export default function NewsDetail() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    API.get(`/news/${slug}`).then((r) => setArticle(r.data));
  }, [slug]);

  if (!article) return <div className="py-20 text-center">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <Link
        to="/news"
        className="text-brand-blue text-sm font-semibold hover:underline"
      >
        ← Back to News
      </Link>
      <h1 className="text-3xl md:text-4xl font-extrabold text-brand-blue mt-4 mb-2">
        {article.title}
      </h1>
      <p className="text-slate-500 text-sm mb-8">
        {new Date(article.createdAt).toLocaleDateString()} · {article.author}
      </p>

      {article.image && (
        <div className="w-full h-80 md:h-96 rounded-2xl overflow-hidden mb-8 shadow-sm">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div
        className="prose max-w-none text-slate-700 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />
    </div>
  );
}
