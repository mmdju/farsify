import type { MDXComponents } from "mdx/types";

// Code blocks and inline code always stay LTR, even on RTL Persian pages.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    pre: (props) => <pre dir="ltr" {...props} />,
    code: (props) => <code dir="ltr" {...props} />,
    ...components,
  };
}
