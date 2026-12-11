import React from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { okaidia as Theme } from "react-syntax-highlighter/dist/cjs/styles/prism";
import { JevStage, type JevStageName } from "~/components/blog/JevStage";
import {
  codeLanguage,
  rehypeDropBlockNewlines,
  rehypePostStructure,
  remarkPostHtml,
  textContent,
} from "./markdownPlugins";

const components = {
  h1: ({ children }) => (
    <h1 className="mt-2 mb-8 text-3xl text-center leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 dark:text-gray-50">
      {children}
    </h1>
  ),
  p: ({ children }) => (
    <p className="text-gray-500  dark:text-gray-300 mx-auto">{children}</p>
  ),
  a: ({ href, children }) => <a href={href}>{children}</a>,
  img: ({ src, alt }) => <img src={src as string} alt={alt || undefined} />,
  pre: ({ node }) => {
    const code = node?.children[0] as Parameters<typeof textContent>[0];
    return (
      <SyntaxHighlighter style={Theme} language={codeLanguage(code)}>
        {textContent(code).replace(/\n$/, "")}
      </SyntaxHighlighter>
    );
  },
  // embedded in posts, see `remarkPostHtml`
  JevStage: ({ stage }: { stage: JevStageName }) => <JevStage stage={stage} />,
  RawHtml: ({ html }: { html: string }) => (
    <div dangerouslySetInnerHTML={{ __html: html }} />
  ),
} as Components;

export const PostBody: React.FC<{ source: string }> = ({ source }) => (
  <ReactMarkdown
    remarkPlugins={[remarkGfm, remarkPostHtml]}
    rehypePlugins={[rehypeDropBlockNewlines, rehypePostStructure]}
    components={components}
  >
    {source}
  </ReactMarkdown>
);
