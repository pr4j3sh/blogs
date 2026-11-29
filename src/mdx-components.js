import MdxPre from "@/components/mdx-pre";

export function useMDXComponents(components) {
  return {
    a: ({ children, className = "", ...props }) => (
      <a
        className={`underline decoration-accent/30 underline-offset-[0.2em] transition-colors duration-200 hover:text-accent hover:decoration-accent/70 ${className}`.trim()}
        {...props}
      >
        {children}
      </a>
    ),
    pre: (props) => <MdxPre {...props} />,
    ...components,
  };
}
