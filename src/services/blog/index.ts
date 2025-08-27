"use server";
import { IBlog } from "@/app/types/blog";

const SERVER_URL = process.env.SERVER_URL;
console.log(SERVER_URL);

export const getBlogs = async (): Promise<IBlog[]> => {
  const response = await fetch(`${SERVER_URL}/blog`);
  const blogs = await response.json();
  return blogs.data as IBlog[];
};

// create blog
export const createBlog = async (blogData: Partial<IBlog>) => {
  const response = await fetch(`${SERVER_URL}/blog`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(blogData),
  });
  if (!response.ok) {
    throw new Error("Failed to create blog");
  }
  return response.json();
};

// get specific blog
export const getBlog = async (id: string): Promise<IBlog | null> => {
  const response = await fetch(`${SERVER_URL}/blog/${id}`);
  if (!response.ok) {
    return null;
  }
  const blog = await response.json();
  return blog.data as IBlog;
};
