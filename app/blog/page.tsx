import Link from "next/link";
import GuideCard from "@/components/GuideCard";
import JsonLd from "@/components/JsonLd";
import { articles } from "@/lib/articles";
import { absoluteUrl, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Sikar Education Guides for Parents",
  description:
    "Practical guides for parents in Sikar: choosing a CBSE school, the school admission process and documents, RTE seats, fees and student health and wellness.",
  path: "/blog",
});

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: "Guides", item: absoluteUrl("/blog") },
  ],
};

export default function BlogIndexPage() {
  return (
    <div className="blog-article">
      <JsonLd data={breadcrumbs} />
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">Guides</li>
          </ol>
        </nav>
        <h1 className="blog-title">Education Guides for Sikar Parents</h1>
        <p className="page-intro">
          Clear, practical guides to help families in Sikar choose a school, prepare for admission and look after
          their children&apos;s health and wellbeing.
        </p>
        <div className="cards-grid cards-grid--coming-soon">
          {articles.map((a) => (
            <GuideCard key={a.slug} article={a} heading="h2" />
          ))}
        </div>
      </div>
    </div>
  );
}
