import { getBlogs } from "@/services/blog";
import { IBlog } from "../types/blog";
import BlogCard from "@/components/blog/blogCard";

import AddBlogComponent from "@/components/blog/AddBlogComponent";

async function Page() {
  const blogs: IBlog[] = await getBlogs();

  return (
    <>
      <div className="text-center mt-20 my-5">
        <h1 className="text-3xl font-bold">My Blog</h1>
        <p className="p-6">Share your thoughts with the world</p>
        <AddBlogComponent />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-7">
        {blogs.map((blog, index) => {
          console.log(blog);
          return <BlogCard {...blog} key={index} />;
        })}
      </div>
    </>
  );
}

export default Page;
