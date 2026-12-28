// Single source of truth for site-wide metadata.
// Change these values once and every page + RSS feed picks it up.
export const SITE = {
  /** Short name, used as "<article> · name" suffix in <title>. */
  name: "fe2x",
  /** Full site title, used on the homepage and in the RSS feed. */
  title: "fe2x · ClarenceC",
  /** Default site description, used as SEO/og description fallback. */
  description:
    "十年全栈研发，现在专注 AI Agent 工程与实用工具。把想法做成能跑起来的产品，也持续输出技术文章与最新 AI 内容。",
  author: "ClarenceC",
  url: "https://fe2x.cc",
  ogImage: "/og.png",
} as const;

export const SOCIAL = {
  github: "https://github.com/ClarenceC",
  x: "https://x.com/lockshiver",
  juejin: "https://juejin.cn/user/3245414054900903",
  rss: "/rss.xml",
} as const;

export const PERSON_ID = "https://fe2x.cc/#person";
