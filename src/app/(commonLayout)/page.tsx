import BlogCard from "@/components/modules/homepage/BlogCard";
import PaginationControls from "@/components/ui/pagination-controls";
import { blogService } from "@/services/blog.service";
import { BlogPost } from "@/types";
import hero from "../../../public/hero.jpg";
import Image from "next/image";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page = "1" } = await searchParams;

  const response = await blogService.getBlogPosts({
    isFeature: true,
    page,
    limit: "6"
   
  });

  const posts: BlogPost[] = response.data?.date || [];
  const pagination = response.data?.pagination || {
    limit: 6,
    page: Number(page),
    total: 0,
    totalPages: 1,
  };

  return (
    <div className="max-w-7xl mx-auto px-4">
      {/* Hero */}
      <section className="h-[calc(100vh-80px)] flex flex-col justify-center">
        <div className="relative w-full h-96 mb-6">
          <Image
            src={hero}
            fill
            alt="Hero"
            className="object-cover rounded-md"
          />
        </div>
        <h1 className="text-5xl font-bold text-center mb-4">
          Welcome to Our Blog
        </h1>
      </section>

      {/* Blog Cards */}
      <section>
         <h2 className="text-2xl font-bold mb-6">All Posts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* Pagination */}
      <section className="mt-10">
        <PaginationControls meta={pagination} />
      </section>
    </div>
  );
}
