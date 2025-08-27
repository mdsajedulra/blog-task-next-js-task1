"use client";

import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createBlog } from "@/services/blog";
import { useState } from "react";
import { toast } from "sonner";

type PostForm = {
  title: string;
  content: string;
  author: string;
  cover: string;
};

export default function AddBlogComponent() {
  const { register, handleSubmit, reset } = useForm<PostForm>();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: PostForm) => {
    console.log("Form Data:", data);
    setLoading(true);

    const post = await createBlog(data);
    console.log(post.success);

    if(post.success){
        toast.success("Post Created")
    }


    reset(); // clear form after submit
    setLoading(false);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Create Post</Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create a New Post</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium">Title</label>
            <Input
              {...register("title", { required: true })}
              placeholder="Enter post title"
            />
          </div>

          {/* Author */}
          <div>
            <label className="block text-sm font-medium">Author</label>
            <Input
              {...register("author", { required: true })}
              placeholder="Enter author name"
            />
          </div>
          {/* cover */}
          <div>
            <label className="block text-sm font-medium"> Thumbnail</label>
            <Input
              {...register("cover", { required: true })}
              placeholder="Enter cover url"
            />
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-medium">Content</label>
            <Textarea
              {...register("content", { required: true })}
              placeholder="Write your content..."
              rows={5}
            />
          </div>

          <DialogFooter className="flex gap-2">
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit">{loading ? "posting" : "Post"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
