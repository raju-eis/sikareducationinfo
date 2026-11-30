import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleBody from "@/components/ArticleBody";
import JsonLd from "@/components/JsonLd";
import { articles, formatDate, getArticle } from "@/lib/articles";
import { absoluteUrl, organization, pageMetadata } from "@/lib/site";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return pageMetadata({
    title: article.seoTitle,
    description: article.description,
    path: `/blog/${article.slug}`,
    type: "article",
    image: { url: article.image, alt: article.imageAlt },
    publishedTime: article.published,
    modifiedTime: article.updated,
  });
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  const url = absoluteUrl(`/blog/${article.slug}`);
  const others = articles.filter((a) => a.slug !== article.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.description,
        image: [article.image],
        datePublished: article.published,
        dateModified: article.updated,
        author: organization,
        publisher: organization,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Guides", item: absoluteUrl("/blog") },
          { "@type": "ListItem", position: 3, name: article.title, item: url },
        ],
      },
    ],
  };

  return (
    <article className="blog-article">
      <JsonLd data={jsonLd} />
      <div className="blog-container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/blog">Guides</Link>
            </li>
            <li aria-current="page">{article.title}</li>
          </ol>
        </nav>
        <h1 className="blog-title">{article.title}</h1>
        <p className="blog-date">
          Published <time dateTime={article.published}>{formatDate(article.published)}</time> · Updated{" "}
          <time dateTime={article.updated}>{formatDate(article.updated)}</time>
        </p>

        <div className="blog-image-wrapper">
          <Image
            src={article.image}
            alt={article.imageAlt}
            width={900}
            height={563}
            sizes="(max-width: 948px) 100vw, 900px"
            preload
            className="blog-image"
          />
        </div>

        <p className="blog-intro">{article.intro}</p>
        <ArticleBody sections={article.body} />
      </div>

      <section className="more-blogs-section" aria-labelledby="more-guides">
        <div className="container">
          <h2 className="section-title" id="more-guides">
            More guides
          </h2>
          <div className="more-blogs-grid more-blogs-grid--two">
            {others.map((a) => (
              <Link key={a.slug} href={`/blog/${a.slug}`} className="more-blog-card more-blog-card--link">
                <Image src={a.image} alt="" width={600} height={375} sizes="(max-width: 768px) 100vw, 400px" />
                <h3 className="more-blog-card-title">{a.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
