import Image from "next/image";
import Link from "next/link";
import { type Article, formatDate } from "@/lib/articles";

export const CARD_SIZES = "(max-width: 768px) 100vw, (max-width: 992px) 50vw, 400px";

export default function GuideCard({ article, heading: Heading }: { article: Article; heading: "h2" | "h3" }) {
  const href = `/blog/${article.slug}`;
  return (
    <article className="card card--coming-soon">
      <div className="card-image-wrapper">
        <Image src={article.image} alt={article.imageAlt} width={600} height={375} sizes={CARD_SIZES} className="card-image" />
      </div>
      <div className="card-content">
        <Heading className="card-title">
          <Link href={href}>{article.title}</Link>
        </Heading>
        <p className="card-meta">
          Updated <time dateTime={article.updated}>{formatDate(article.updated)}</time>
        </p>
        <p className="card-description">{article.summary}</p>
        <Link href={href} className="btn btn--secondary" aria-label={`Read more: ${article.title}`}>
          Read More
        </Link>
      </div>
    </article>
  );
}
