export default function Footer({ author }) {
  return (
    <footer className="mt-20 flex flex-col gap-4 border-t border-border/70 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      {/* Previous pr4j3sh/ui classes: btns */}
      <p className="tracking-wide">
        &copy; {new Date().getFullYear()}{" "}
        <a
          href={author?.URL}
          target="_blank"
          rel="noreferrer"
          className="text-foreground/80 underline decoration-border underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent/40"
        >
          {author?.USERNAME}
        </a>
      </p>
      <div className="flex items-center gap-4 text-[0.8rem] tracking-[0.12em] uppercase">
        <a
          href={author?.CHAT}
          target="_blank"
          rel="noreferrer"
          className="text-muted-foreground transition-colors duration-200 hover:text-foreground"
        >
          Chat
        </a>
        <span className="text-border" aria-hidden="true">
          /
        </span>
        <a
          href={author?.GITHUB}
          target="_blank"
          rel="noreferrer"
          className="text-muted-foreground transition-colors duration-200 hover:text-foreground"
        >
          GitHub
        </a>
      </div>
    </footer>
  );
}
