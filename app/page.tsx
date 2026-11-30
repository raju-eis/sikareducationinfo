import Image from "next/image";
import Link from "next/link";
import GuideCard, { CARD_SIZES } from "@/components/GuideCard";
import JsonLd from "@/components/JsonLd";
import { articles } from "@/lib/articles";
import { organization, pageMetadata, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: `${SITE_NAME} | Education News & School Updates in Sikar`,
  description:
    "Verified education updates for Sikar district: guides to CBSE schools, the school admission process, RTE seats, fees and student health for parents in Sikar.",
  path: "/",
  absoluteTitle: true,
});

const FEATURED = [
  {
    title: "Top Schools in Sikar 2026",
    text: "Discover CBSE schools in Sikar district, with a starting list, how to verify affiliation and what to compare before you choose.",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80",
    alt: "A school building with a playground in front",
    href: "/blog/best-cbse-schools-in-sikar",
  },
  {
    title: "Admission Updates 2026",
    text: "Understand the admission process, documents required, age guidance and how RTE seats work for schools across Sikar.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80",
    alt: "Children writing in notebooks at their classroom desks",
    href: "/blog/sikar-school-admissions-faq",
  },
  {
    title: "School Fee Structure Guide",
    text: "What to ask about tuition, annual charges, deposits and extra costs before you pay school fees in Sikar.",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80",
    alt: "Students gathered in a lecture hall",
    href: "/blog/sikar-school-admissions-faq#fees",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="hero" id="home">
        <div className="hero-overlay" />
        <div className="hero-background">
          {/* TODO: confirm licence/resolution of hero image (612x305, looks like a stock preview) */}
          <Image
            src="/images/sikaredu.jpg"
            alt="School children with backpacks walking down a school corridor"
            fill
            sizes="100vw"
            preload
            className="hero-image"
          />
        </div>
        <div className="hero-content">
          <h1 className="hero-title">Your Trusted Source for Education Updates in Sikar</h1>
          <p className="hero-description">
            Welcome to SikarEducationInfo.com. We share verified, practical guides about schools, admissions and
            education in Sikar district to help parents make informed decisions.
          </p>
        </div>
      </section>

      <section className="featured-section" id="about" aria-label="Featured topics">
        <div className="container">
          <div className="cards-grid cards-grid--featured">
            {FEATURED.map((card) => (
              <article className="card card--featured" key={card.title}>
                <div className="card-image-wrapper">
                  <Image src={card.image} alt={card.alt} width={600} height={375} sizes={CARD_SIZES} className="card-image" />
                </div>
                <div className="card-content">
                  <h2 className="card-title">{card.title}</h2>
                  <p className="card-description">{card.text}</p>
                  <Link href={card.href} className="btn btn--primary" aria-label={`Read more: ${card.title}`}>
                    Read More
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="coming-soon-section" id="schools" aria-labelledby="latest-guides">
        <div className="container">
          <h2 className="section-title" id="latest-guides">
            Latest guides
          </h2>
          <div className="cards-grid cards-grid--coming-soon">
            {articles.map((a) => (
              <GuideCard key={a.slug} article={a} heading="h3" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
