import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formeProducts, formatFormePrice, getFormeProduct } from "@/data/forme";
import { FormePageShell } from "../../forme-page-shell";

export function generateStaticParams() {
  return formeProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const product = getFormeProduct((await params).slug);
  return product ? { title: { absolute: `${product.name} | FORME SYSTEMS` }, description: product.summary } : {};
}

export default async function FormeProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const product = getFormeProduct((await params).slug);
  if (!product) notFound();
  const related = formeProducts.filter((item) => item.slug !== product.slug).slice(0, 2);

  return (
    <FormePageShell>
      <section className="forme-product-detail-hero">
        <div className="forme-container forme-product-detail-grid">
          <div className="forme-detail-copy forme-reveal"><Link className="forme-back-link" href="/products">← Products</Link><p className="forme-kicker">{product.category} system</p><h1>{product.name}</h1><p>{product.description}</p><div className="forme-detail-price"><span>Starting at</span><strong>{formatFormePrice(product.price)}원</strong><small>부가세 및 배송·설치비 별도</small></div><Link className="forme-button forme-button-dark" href={`/quote?product=${product.slug}`}>이 제품으로 견적 구성 <span aria-hidden="true">↗</span></Link></div>
          <div className="forme-detail-image forme-reveal"><Image src={product.image} alt={product.alt} fill preload sizes="(min-width: 900px) 58vw, 100vw" /><span>FORME / {product.category.toUpperCase()}</span></div>
        </div>
      </section>
      <section className="forme-detail-specs"><div className="forme-container forme-spec-grid"><div><span>Dimensions</span><strong>{product.size}</strong></div><div><span>Materials</span><strong>{product.materials}</strong></div><div><span>Lead time</span><strong>{product.leadTime}</strong></div></div></section>
      <section className="forme-section forme-detail-features"><div className="forme-container"><div className="forme-section-heading forme-reveal"><div><p className="forme-kicker">System details</p><h2>필요한 기능만 남긴<br />명확한 구조</h2></div><p className="forme-heading-note">부품을 교체하거나 추가할 수 있어 전체 가구를 바꾸지 않고도 새로운 구성으로 전환할 수 있습니다.</p></div><ol>{product.features.map((feature, index) => <li className="forme-reveal" key={feature}><span>0{index + 1}</span><p>{feature}</p></li>)}</ol></div></section>
      <section className="forme-detail-options"><div className="forme-container forme-options-grid"><div><p className="forme-kicker">Available options</p><h2>공간의 분위기에 맞는<br />마감과 구성을 선택하세요.</h2></div><ul>{product.options.map((option, index) => <li key={option}><i className={`forme-option-swatch forme-option-${index + 1}`} /><span>{option}</span></li>)}</ul></div></section>
      <section className="forme-section forme-related"><div className="forme-container"><div className="forme-section-heading"><div><p className="forme-kicker">Complete the system</p><h2>함께 구성하기 좋은 제품</h2></div></div><div className="forme-related-grid">{related.map((item) => <Link href={`/products/${item.slug}`} key={item.slug}><div><Image src={item.image} alt={item.alt} fill sizes="(min-width: 700px) 50vw, 100vw" /></div><span>{item.category}</span><h3>{item.name}</h3></Link>)}</div></div></section>
    </FormePageShell>
  );
}
