import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { formeProducts, formatFormePrice } from "@/data/forme";
import { FormePageShell } from "../forme-page-shell";

export const metadata: Metadata = {
  title: { absolute: "Products | FORME SYSTEMS" },
  description: "업무 방식과 공간 변화에 맞춰 조합할 수 있는 FORME SYSTEMS의 모듈형 오피스 가구를 살펴보세요.",
};

export default function FormeProductsPage() {
  return (
    <FormePageShell>
      <section className="forme-page-hero forme-page-hero-light">
        <div className="forme-container">
          <p className="forme-kicker">Product collection · 2026</p>
          <div className="forme-page-title-row"><h1>Built to<br />adapt.</h1><p>지금 필요한 좌석에서 시작해 다음 변화까지 이어지는 시스템. 크기와 소재, 옵션을 조합해 공간에 맞는 가구를 구성하세요.</p></div>
        </div>
      </section>
      <section className="forme-catalog-section">
        <div className="forme-container forme-catalog-head"><span>All products</span><p>{String(formeProducts.length).padStart(2, "0")} systems</p></div>
        <div className="forme-container forme-catalog-grid">
          {formeProducts.map((product, index) => (
            <article className="forme-catalog-card forme-reveal" key={product.slug} style={{ "--delay": `${index * 65}ms` } as React.CSSProperties}>
              <Link href={`/products/${product.slug}`}>
                <div className="forme-catalog-image"><Image src={product.image} alt={product.alt} fill sizes="(min-width: 900px) 50vw, 100vw" /><span>0{index + 1}</span></div>
                <div className="forme-catalog-body"><div><small>{product.category}</small><h2>{product.name}</h2></div><i aria-hidden="true">↗</i><p>{product.summary}</p><strong>{formatFormePrice(product.price)}원부터</strong></div>
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="forme-inline-cta"><div className="forme-container"><p>구성을 결정하기 어렵다면 좌석 수부터 알려주세요.</p><Link className="forme-button forme-button-dark" href="/quote">견적 구성 시작하기 <span aria-hidden="true">↗</span></Link></div></section>
    </FormePageShell>
  );
}
