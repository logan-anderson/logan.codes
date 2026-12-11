// Small unified plugins shared by the markdown renderers (blog posts and project
// READMEs). They keep the rendered HTML identical to what the site produced
// when posts were rendered by TinaCMS.

type Node = {
  type: string;
  value?: string;
  tagName?: string;
  position?: unknown;
  properties?: Record<string, unknown>;
  data?: { hName?: string; hProperties?: Record<string, unknown> };
  children?: Node[];
};

const walk = (node: Node, visit: (node: Node) => void) => {
  visit(node);
  node.children?.forEach((child) => walk(child, visit));
};

// Components that posts can embed, e.g. `<Iframe url="..." width="..." height="..." />`
const COMPONENT_RE = /^<(Iframe|JevStage)\b([^>]*?)\/?>\s*$/;
const attr = (attrs: string, name: string) =>
  attrs.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];

/**
 * Raw HTML in a post: `<Iframe />` becomes an iframe, `<JevStage />` the Jev
 * demo component, and any other HTML is rendered as-is inside a <div>.
 */
export const remarkPostHtml = () => (tree: Node) => {
  walk(tree, (node) => {
    if (node.type !== "html") return;
    const value = node.value || "";
    const component = value.trim().match(COMPONENT_RE);
    node.type = "postHtml";
    node.children = [];
    if (component?.[1] === "Iframe") {
      node.data = {
        hName: "iframe",
        hProperties: {
          width: attr(component[2], "width"),
          height: attr(component[2], "height"),
          src: attr(component[2], "url") || "",
        },
      };
    } else if (component?.[1] === "JevStage") {
      node.data = {
        hName: "JevStage",
        hProperties: { stage: attr(component[2], "stage") },
      };
    } else {
      node.data = { hName: "RawHtml", hProperties: { html: value } };
    }
  });
};

/**
 * remark-rehype puts "\n" text nodes between block elements. They have no
 * source position (unlike real soft line breaks), so they are easy to drop.
 */
export const rehypeDropBlockNewlines = () => (tree: Node) => {
  walk(tree, (node) => {
    if (!node.children || node.tagName === "pre" || node.tagName === "code") {
      return;
    }
    node.children = node.children.filter(
      (child) =>
        !(child.type === "text" && child.value === "\n" && !child.position)
    );
  });
};

const BLOCK_TAGS = new Set([
  "ul",
  "ol",
  "pre",
  "blockquote",
  "table",
  "hr",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "iframe",
  "JevStage",
  "RawHtml",
]);

const isParagraph = (node: Node) =>
  node.type === "element" && node.tagName === "p";
const isBlock = (node: Node) =>
  node.type === "element" && BLOCK_TAGS.has(node.tagName || "");

/**
 * Blog post structure:
 *  - blockquotes contain their inline text directly (no <p>)
 *  - list items wrap their text in a <div>, followed by any nested lists
 */
export const rehypePostStructure = () => (tree: Node) => {
  walk(tree, (node) => {
    if (node.type !== "element" || !node.children) return;
    if (node.tagName === "blockquote") {
      node.children = node.children.flatMap((child) =>
        isParagraph(child) ? child.children || [] : [child]
      );
    }
    if (node.tagName === "li") {
      const children: Node[] = [];
      let inline: Node[] = [];
      const flush = () => {
        if (inline.length) {
          children.push({
            type: "element",
            tagName: "div",
            properties: {},
            children: inline,
          });
        }
        inline = [];
      };
      node.children.forEach((child) => {
        if (isParagraph(child)) {
          flush();
          inline.push(...(child.children || []));
          flush();
        } else if (isBlock(child)) {
          flush();
          children.push(child);
        } else {
          inline.push(child);
        }
      });
      flush();
      node.children = children;
    }
  });
};

/** Text content of a hast node (used to pull the source out of code blocks). */
export const textContent = (node: Node | undefined): string =>
  !node
    ? ""
    : node.type === "text"
    ? node.value || ""
    : (node.children || []).map(textContent).join("");

/** `language-js` class on a <code> element -> `js` */
export const codeLanguage = (code: Node | undefined) => {
  const className = code?.properties?.className;
  const classes = Array.isArray(className) ? className : [];
  const lang = classes.find(
    (c): c is string => typeof c === "string" && c.startsWith("language-")
  );
  return lang?.slice("language-".length);
};
