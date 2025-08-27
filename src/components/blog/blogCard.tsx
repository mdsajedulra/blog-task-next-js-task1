import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { IBlog } from "@/app/types/blog";

function BlogCard({
  title,
  _id,
  author,
  content,
  cover,
  createdAt,
  
}: IBlog) {
  return (
    <Link href={`/blogs/${_id}`}>
      <Card className="mb-4 cursor-pointer hover:shadow-lg transition-shadow duration-300">
        {/* Thumbnail */}
        {cover && (
          <div className="relative w-full h-48 rounded-t-xl overflow-hidden">
            <Image
              src={cover}
              alt={title}
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
        )}

        <CardHeader className="pt-4">
          <CardTitle>{title}</CardTitle>
          <CardDescription className="text-gray-500">
            {author} · {new Date(createdAt).toLocaleDateString()}
          </CardDescription>
        </CardHeader>

        <CardContent className="text-gray-700 line-clamp-3">
          {content}
        </CardContent>
      </Card>
    </Link>
  );
}

export default BlogCard;
