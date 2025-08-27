"use client";

import { IBlog } from "@/app/types/blog";
import { getBlog } from "@/services/blog";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import * as React from "react";

export default function BlogDetailsPage({ params }: { params: Promise<{ blogId: string }> }) {
  const unwrappedParams = React.use(params); // unwrap the Promise
  const { blogId } = unwrappedParams;

  const [blog, setBlog] = useState<IBlog | null>(null);
  const router = useRouter();

  useEffect(() => {
    async function fetchBlog() {
      try {
        const res = await getBlog(blogId);
        setBlog(res);
      } catch (err) {
        console.error("Error fetching blog:", err);
      }
    }
    fetchBlog();
  }, [blogId]);

  if (!blog) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <p className="text-gray-500 text-lg">Loading blog...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 mb-6 text-blue-600 hover:text-blue-800 font-medium"
      >
        ← Back
      </button>

      {/* Thumbnail */}
      {blog.cover && (
        <div className="relative w-full h-80 rounded-3xl overflow-hidden shadow-lg mb-6">
          <Image
            src={blog.cover}
            alt={blog.title}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      )}

      {/* Title */}
      <h1 className="text-4xl font-extrabold mb-4 text-gray-900">{blog.title}</h1>

      {/* Metadata (optional) */}
      {blog.author && (
        <p className="text-gray-500 mb-6">
          By <span className="font-medium">{blog.author}</span>
        </p>
      )}

      {/* Content */}
      <div
        className="prose max-w-none text-gray-800 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />
    </div>
  );
}
