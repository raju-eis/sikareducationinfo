import Link from "next/link";
import type { Block, Rich, Section } from "@/lib/articles";

function RichText({ value }: { value: Rich }) {
  if (typeof value === "string") return value;
  return value.map((part, i) => {
    if (typeof part === "string") return part;
    return part.href.startsWith("/") ? (
      <Link key={i} href={part.href}>
        {part.text}
      </Link>
    ) : (
      <a key={i} href={part.href} target="_blank" rel="noopener noreferrer">
        {part.text}
      </a>
    );
  });
}

function BlockView({ block }: { block: Block }) {
  if ("p" in block) return <p><RichText value={block.p} /></p>;
  if ("h3" in block) return <h3>{block.h3}</h3>;
  if ("ul" in block)
    return (
      <ul>
        {block.ul.map((item, i) => (
          <li key={i}><RichText value={item} /></li>
        ))}
      </ul>
    );
  if ("ol" in block)
    return (
      <ol>
        {block.ol.map((item, i) => (
          <li key={i}><RichText value={item} /></li>
        ))}
      </ol>
    );
  if ("table" in block)
    return (
      <div className="table-wrapper">
        <table>
          <caption>{block.table.caption}</caption>
          <thead>
            <tr>
              {block.table.head.map((h) => (
                <th key={h} scope="col">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.table.rows.map((row) => (
              <tr key={row[0]}>
                <th scope="row">{row[0]}</th>
                {row.slice(1).map((cell, i) => (
                  <td key={i}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  return (
    <>
      {block.faq.map((item) => (
        <div className="faq-item" key={item.q}>
          <h3>{item.q}</h3>
          <p>{item.a}</p>
        </div>
      ))}
    </>
  );
}

export default function ArticleBody({ sections }: { sections: Section[] }) {
  return (
    <div className="article-body">
      {sections.map((s) => (
        <section key={s.heading} id={s.id}>
          <h2>{s.heading}</h2>
          {s.blocks.map((b, i) => (
            <BlockView key={i} block={b} />
          ))}
        </section>
      ))}
    </div>
  );
}
