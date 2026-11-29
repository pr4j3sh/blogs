"use client";

import { useRef, useState } from "react";

export default function MdxPre({ children, ...props }) {
  const preRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    const text = preRef.current?.textContent ?? "";
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="group/code my-6 overflow-hidden rounded-xl border border-border/70 bg-surface">
      <div className="flex items-center justify-end border-b border-border/60 bg-surface/80 px-3 py-2">
        <button
          type="button"
          onClick={onCopy}
          aria-label={copied ? "Copied code" : "Copy code"}
          className="inline-flex items-center rounded-md border border-border/70 bg-background/70 px-2.5 py-1 text-[11px] font-medium tracking-[0.08em] text-muted-foreground uppercase transition-all duration-200 hover:border-accent/40 hover:text-foreground"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre
        ref={preRef}
        {...props}
        className={`m-0 overflow-x-hidden rounded-none border-0 bg-transparent px-4 py-4 text-[0.875rem] leading-relaxed shadow-none ${props.className ?? ""}`.trim()}
      >
        {children}
      </pre>
    </div>
  );
}