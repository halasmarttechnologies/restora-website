import { describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";
import { WHATSAPP } from "@/constants/booking";
import { BLOG_POSTS } from "@/constants/blog";
import { FAQ_CONTENT } from "@/constants/faq";
import { SERVICES } from "@/constants/services";
import {
  blogPostingNode,
  businessGraph,
  faqNode,
  HOME_CRUMB,
  pageGraph,
  serializeJsonLd,
  serviceListNode,
  serviceNode,
} from "@/lib/structured-data";

const now = new Date("2026-12-08T12:00:00+04:00");
const deepTissue = SERVICES.find(({ name }) => name === "Deep Tissue")!;
const reflexology = SERVICES.find(({ name }) => name === "Reflexology")!;

describe("serializeJsonLd", () => {
  it("can't end its script element early, however the data is written", () => {
    const data = { text: "</script><script>alert(1)</script> & \u2028" };
    const json = serializeJsonLd(data);

    expect(json).not.toMatch(/[<>&\u2028]/);
    expect(JSON.parse(json)).toEqual(data);
  });
});

describe("businessGraph", () => {
  const [business, website] = businessGraph(now)["@graph"];
  if (!business || !website) throw new Error("business graph is incomplete");

  it("names Restora's Instagram account as the same business", () => {
    expect(business).toMatchObject({ sameAs: ["https://www.instagram.com/restora_ae/"] });
  });

  it("describes Restora as a business serving Dubai", () => {
    expect(business).toMatchObject({
      "@type": "HealthAndBeautyBusiness",
      name: "Restora",
      url: `${siteConfig.url}/`,
      telephone: `+${WHATSAPP.number}`,
      areaServed: { "@type": "City", name: "Dubai" },
      currenciesAccepted: "AED",
    });
  });

  it("gives its hours every day from 10 am and its price range", () => {
    expect(business).toMatchObject({
      openingHoursSpecification: { opens: "10:00", closes: "23:59" },
      priceRange: "AED 450–800",
    });
    expect(business.openingHoursSpecification!.dayOfWeek).toHaveLength(7);
  });

  it("uses full addresses for its logo and image", () => {
    expect(business.logo).toBe(`${siteConfig.url}/icons/icon-512.png`);
    expect(business.image!.startsWith(siteConfig.url)).toBe(true);
  });

  it("names the website and links it to the business", () => {
    expect(website).toMatchObject({ "@type": "WebSite", publisher: { "@id": business["@id"] } });
  });
});

describe("serviceNode", () => {
  it("prices each length the treatment offers", () => {
    const node = serviceNode(deepTissue, "Deep tissue massage at home.", now);

    expect(node).toMatchObject({
      "@type": "Service",
      name: "Deep Tissue",
      areaServed: { name: "Dubai" },
      url: `${siteConfig.url}/services/deep-tissue`,
    });
    expect(node.offers.map(({ price }) => price)).toEqual([450, 690, 800]);
    expect(node.offers.every(({ priceCurrency }) => priceCurrency === "AED")).toBe(true);
  });

  it("leaves out a length without a listed price", () => {
    expect(serviceNode(reflexology, "Reflexology.", now).offers.map(({ price }) => price)).toEqual([
      450,
    ]);
  });
});

describe("page graphs", () => {
  it("ends with breadcrumbs from the home page", () => {
    const graph = pageGraph(
      [HOME_CRUMB, { name: "Services", path: "/services" }],
      serviceListNode(SERVICES),
    );
    const trail = graph["@graph"].at(-1) as {
      itemListElement: { position: number; item: string }[];
    };

    expect(trail.itemListElement.map(({ position, item }) => [position, item])).toEqual([
      [1, `${siteConfig.url}/`],
      [2, `${siteConfig.url}/services`],
    ]);
  });

  it("lists every treatment on the menu", () => {
    expect(serviceListNode(SERVICES).itemListElement).toHaveLength(SERVICES.length);
  });

  it("dates and attributes a blog post", () => {
    const post = BLOG_POSTS[0]!;

    expect(blogPostingNode(post)).toMatchObject({
      "@type": "BlogPosting",
      headline: post.title,
      datePublished: post.date,
      author: { name: "Restora" },
    });
  });

  it("includes every question on the FAQ page", () => {
    const count = FAQ_CONTENT.groups.reduce((sum, { items }) => sum + items.length, 0);

    expect(faqNode(FAQ_CONTENT.groups).mainEntity).toHaveLength(count);
  });
});
