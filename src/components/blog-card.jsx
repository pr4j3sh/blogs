import Link from "next/link";
import { format } from "date-fns";

export default function BlogCard({ blog }) {
  const date = format(new Date(blog?.date), "MMMM d, yyyy");

  return (
    <article className="group border-b border-border/60 py-6 first:pt-0 last:border-b-0 last:pb-0">
      {/* Previous pr4j3sh/ui classes: card, card-body */}
      <Link href={`/blogs/${blog?.slug}`} className="block">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
          <h3 className="font-serif text-[1.6rem] leading-tight tracking-tight text-foreground transition-colors duration-200 group-hover:text-accent">
            {blog?.title}
          </h3>
          <time
            dateTime={blog?.date}
            className="shrink-0 text-xs tracking-[0.14em] text-muted-foreground uppercase"
          >
            {date}
          </time>
        </div>
      </Link>
    </article>
  );
}
