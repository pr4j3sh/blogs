import { AUTHOR, SITE } from "@/lib/consts";
import { getBlogs } from "@/lib/utils";
import Link from "next/link";

export default async function Page({ params }) {
  const { slug } = await params;
  const { default: Blog } = await import(`@/blogs/${slug}.md`);

  return (
    <main className="flex-1 pb-8">
      {/* Previous pr4j3sh/ui classes: btns, icon */}
      <div className="py-6 sm:py-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 text-sm tracking-[0.12em] text-muted-foreground uppercase transition-colors duration-200 hover:text-foreground"
        >
          <span
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border/70 transition-all duration-200 group-hover:border-accent/40 group-hover:bg-surface"
            aria-hidden="true"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              className="transition-transform duration-200 group-hover:-translate-x-0.5"
            >
              <path
                fill="currentColor"
                d="m9 18l-6-6l6-6l1.4 1.4L6.8 11H21v2H6.8l3.6 3.6z"
              />
            </svg>
          </span>
          <span>Back to writing</span>
        </Link>
      </div>

      <article className="prose prose-base md:prose-lg prose-editorial dark:prose-invert max-w-none prose-headings:scroll-mt-24">
        <Blog />
      </article>
    </main>
  );
}

export async function generateStaticParams() {
  const blogs = await getBlogs();
  return blogs;
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blogs = await getBlogs();
  const post = blogs.find((b) => b.slug === slug);

  return {
    title: `${post.title} | pr4j3sh/blogs`,
    description: `Read about ${post.title} — a blog post by ${AUTHOR.NAME}.`,
    authors: [{ name: AUTHOR.NAME, url: AUTHOR.URL }],
    openGraph: {
      title: post.title,
      description: `Read about ${post.title} by ${AUTHOR.NAME}.`,
      type: "article",
      publishedTime: post.date,
      siteName: SITE.TITLE,
    },
    twitter: {
      card: "summary",
      title: post.title,
      description: `Read about ${post.title} by ${AUTHOR.NAME}.`,
    },
  };
}
