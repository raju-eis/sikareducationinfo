import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for could not be found on SikarEducationInfo.com.",
};

export default function NotFound() {
  return (
    <div className="blog-article">
      <div className="blog-container">
        <h1 className="blog-title">Page not found</h1>
        <p className="blog-intro">
          Sorry, we could not find that page. It may have moved. These links should help you find what you need:
        </p>
        <ul className="not-found-links">
          <li>
            <Link href="/">Home page</Link>
          </li>
          <li>
            <Link href="/blog">All education guides</Link>
          </li>
          {articles.map((a) => (
            <li key={a.slug}>
              <Link href={`/blog/${a.slug}`}>{a.title}</Link>
            </li>
          ))}
        </ul>
        <Link href="/" className="btn btn--primary">
          Back to home
        </Link>
      </div>
    </div>
  );
}
