import BlogCard from "@/components/blog-card";
import { getBlogs } from "@/lib/utils";

export default async function Home() {
  const blogs = await getBlogs();

  return (
    <main className="flex-1 pb-8">
      <section className="py-12 sm:py-16">
        <p className="mb-5 text-xs tracking-[0.24em] text-muted-foreground uppercase">
          Notes &amp; explorations
        </p>
        <h1 className="max-w-3xl font-serif text-[clamp(2.7rem,7vw,5rem)] leading-[0.95] tracking-[-0.04em] text-foreground">
          Sharing my learning
          <span className="block text-muted italic">with the world.</span>
        </h1>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          Thoughts on software, experiments, and the small lessons picked up
          along the way.
        </p>
      </section>

      <section className="pt-8">
        <div className="mb-8 flex items-center gap-4">
          <p className="text-xs tracking-[0.22em] text-muted-foreground uppercase">
            Recent writing
          </p>
          <div className="h-px flex-1 bg-border/70" aria-hidden="true" />
        </div>

        <div>
          {blogs.length > 0 ? (
            blogs.map((blog) => <BlogCard key={blog?.slug} blog={blog} />)
          ) : (
            <p className="py-10 text-sm tracking-wide text-muted-foreground">
              No blogs to show.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
