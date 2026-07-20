// src/components/ui/BlogCard.tsx
import Link from "next/link";
import Image from "next/image";

export interface IBlogData {
  _id: string;
  title: string;
  shortDescription: string;
  content?: string;
  category: string;
  image?: string;
  authorEmail: string;
  createdAt?: string;
  updatedAt?: string;
}

export function BlogCard({ blog }: { blog: IBlogData }) {
  const displayImage =
    blog.image && blog.image.trim() !== ""
      ? blog.image
      : "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80";

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col h-full">
      <div className="relative h-48 w-full bg-slate-100">
        <Image
          src={displayImage}
          alt={blog.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-600 border border-indigo-100">
            {blog.category}
          </span>
          <span className="text-[10px] text-slate-400 font-mono">
            {blog.authorEmail ? blog.authorEmail.split("@")[0] : "Author"}
          </span>
        </div>

        <h3 className="font-bold text-slate-900 text-base mb-2 line-clamp-1">
          {blog.title}
        </h3>

        <p className="text-slate-600 text-xs line-clamp-2 mb-4 flex-grow">
          {blog.shortDescription}
        </p>

        <Link
          href={`/blogs/${blog._id}`}
          className="w-full text-center bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold py-2.5 rounded-xl transition"
        >
          Read Article →
        </Link>
      </div>
    </div>
  );
}