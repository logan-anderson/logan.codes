import React from "react";
import ReactMarkdown, {
  defaultUrlTransform,
  type Components,
} from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { okaidia as Theme } from "react-syntax-highlighter/dist/cjs/styles/prism";
import {
  codeLanguage,
  rehypeDropBlockNewlines,
  textContent,
} from "./markdownPlugins";

export const STYLES =
  "prose prose-blue prose-lg text-lg max-w-prose mx-auto mb-6 dark:prose-dark";

const H1_CLASS =
  "mt-2 mb-8 text-3xl text-center leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 dark:text-gray-50";

const SubHeading: Components["h2"] = ({ children }) => (
  <h2 className={H1_CLASS}>{children}</h2>
);

const components: Components = {
  h1: ({ children }) => <h1 className={H1_CLASS}>{children}</h1>,
  h2: SubHeading,
  h3: SubHeading,
  h4: SubHeading,
  h5: SubHeading,
  h6: SubHeading,
  p: ({ children }) => <p className="text-gray-500 dark:text-gray-300 mx-auto">{children}</p>,
  pre: ({ node }) => {
    const code = node?.children[0] as Parameters<typeof textContent>[0];
    return (
      <SyntaxHighlighter style={Theme} language={codeLanguage(code)}>
        {textContent(code).replace(/\n$/, "")}
      </SyntaxHighlighter>
    );
  },
};

export const MarkdownBody: React.FC<{
  source: string;
  /** Rewrites image URLs, e.g. to resolve relative README images. */
  transformImageUri?: (src: string) => string;
}> = ({ source, transformImageUri }) => (
  <ReactMarkdown
    remarkPlugins={[remarkGfm]}
    rehypePlugins={[rehypeRaw, rehypeDropBlockNewlines]}
    components={components}
    urlTransform={(url, key, node) => {
      const safe = defaultUrlTransform(url);
      return transformImageUri && node.tagName === "img" && key === "src"
        ? transformImageUri(safe)
        : safe;
    }}
  >
    {source}
  </ReactMarkdown>
);
