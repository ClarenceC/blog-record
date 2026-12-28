import { PERSON_ID, SITE, SOCIAL } from "../consts";

export function personSchema() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE.author,
    url: `${SITE.url}/about/`,
    sameAs: [SOCIAL.github, SOCIAL.x, SOCIAL.juejin],
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    inLanguage: "zh-CN",
    publisher: { "@id": PERSON_ID },
    author: { "@id": PERSON_ID },
  };
}

export function siteGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [websiteSchema(), personSchema()],
  };
}
