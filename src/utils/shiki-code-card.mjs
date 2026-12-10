/**
 * Parse an optional title or filename attribute from a fenced code block's meta string.
 * @param {string} rawMeta
 * @returns {string}
 */
function parseTitle(rawMeta) {
  if (!rawMeta) return "";
  const match = rawMeta.match(
    /(?:title|filename)=(?:"([^"]+)"|'([^']+)')/,
  );
  return (match?.[1] ?? match?.[2] ?? "").trim();
}

/**
 * Shiki transformer that wraps each rendered `<pre class="astro-code">`
 * inside a `.code-card` container with a header bar and copy button.
 */
export function codeCardTransformer() {
  return {
    name: "code-card",
    root(hast) {
      const pre = hast.children.find(
        (child) => child.type === "element" && child.tagName === "pre",
      );
      if (!pre) return;

      const lang = (this.options.lang ?? "").trim();
      const rawMeta = this.options.meta?.__raw ?? "";
      const title = parseTitle(rawMeta);
      const label =
        title ||
        (lang && lang !== "plaintext" && lang !== "text" ? lang : "");

      const metaChildren = label
        ? [
            {
              type: "element",
              tagName: "span",
              properties: { className: ["code-card-label"] },
              children: [{ type: "text", value: label }],
            },
          ]
        : [];

      const copyIcon = {
        type: "element",
        tagName: "svg",
        properties: {
          className: ["icon-copy"],
          width: "16",
          height: "16",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "1.8",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          ariaHidden: "true",
        },
        children: [
          {
            type: "element",
            tagName: "rect",
            properties: {
              x: "9",
              y: "9",
              width: "13",
              height: "13",
              rx: "2",
              ry: "2",
            },
            children: [],
          },
          {
            type: "element",
            tagName: "path",
            properties: {
              d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1",
            },
            children: [],
          },
        ],
      };

      const checkIcon = {
        type: "element",
        tagName: "svg",
        properties: {
          className: ["icon-check"],
          width: "16",
          height: "16",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "1.8",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          ariaHidden: "true",
        },
        children: [
          {
            type: "element",
            tagName: "polyline",
            properties: {
              points: "20 6 9 17 4 12",
            },
            children: [],
          },
        ],
      };

      const header = {
        type: "element",
        tagName: "div",
        properties: { className: ["code-card-header"] },
        children: [
          {
            type: "element",
            tagName: "div",
            properties: { className: ["code-card-meta"] },
            children: metaChildren,
          },
          {
            type: "element",
            tagName: "button",
            properties: {
              type: "button",
              className: ["code-card-copy"],
              ariaLabel: "Copy code",
              title: "Copy code",
            },
            children: [copyIcon, checkIcon],
          },
        ],
      };

      hast.children = [
        {
          type: "element",
          tagName: "div",
          properties: { className: ["code-card"] },
          children: [header, pre],
        },
      ];
    },
  };
}
