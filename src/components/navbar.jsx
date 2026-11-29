import Link from "next/link";
import ModeToggle from "./mode-toggle";

export default function Navbar({ site }) {
  return (
    <nav className="flex items-center justify-between py-8 sm:py-10">
      {/* Previous pr4j3sh/ui classes: font-semibold, btns */}
      <Link
        href="/"
        className="group inline-flex items-baseline gap-2 text-foreground transition-colors duration-200"
      >
        <span className="font-serif text-xl tracking-tight sm:text-2xl">
          {site?.REPO}
        </span>
        <span className="text-xs tracking-[0.2em] text-muted-foreground uppercase transition-colors duration-200 group-hover:text-muted">
          journal
        </span>
      </Link>
      <div className="flex items-center gap-3">
        <ModeToggle />
      </div>
    </nav>
  );
}
