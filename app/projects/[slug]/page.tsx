import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formeProjects, formeProducts, getFormeProject } from "@/data/forme";
import { FormePageShell } from "../../forme-page-shell";

export function generateStaticParams() {
  return formeProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = getFormeProject((await params).slug);
  return project ? { title: { absolute: `${project.title} | FORME SYSTEMS` }, description: project.summary } : {};
}

export default async function FormeProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getFormeProject((await params).slug);
  if (!project) notFound();
  const usedProducts = formeProducts.filter((product) => project.products.includes(product.slug));

  return (
    <FormePageShell>
      <section className="forme-project-detail-hero">
        <Image src={project.image} alt={project.alt} fill preload sizes="100vw" />
        <div className="forme-project-detail-shade" />
        <div className="forme-container"><Link className="forme-back-link" href="/projects">← Projects</Link><p className="forme-kicker">{project.sector} · {project.location}</p><h1>{project.title}</h1><p>{project.summary}</p></div>
      </section>
      <section className="forme-project-facts"><div className="forme-container"><div><span>Location</span><strong>{project.location}</strong></div><div><span>Area</span><strong>{project.area}</strong></div><div><span>Capacity</span><strong>{project.seats}</strong></div><div><span>Completed</span><strong>{project.year}</strong></div></div></section>
      <section className="forme-section forme-project-story"><div className="forme-container"><header><p className="forme-kicker">Project story</p><h2>변화하는 업무 방식을<br />공간이 따라갈 수 있도록.</h2></header><div className="forme-story-list"><article className="forme-reveal"><span>01 · Challenge</span><p>{project.challenge}</p></article><article className="forme-reveal"><span>02 · Solution</span><p>{project.solution}</p></article><article className="forme-reveal"><span>03 · Result</span><p>{project.result}</p></article></div></div></section>
      <section className="forme-section forme-project-products"><div className="forme-container"><div className="forme-section-heading"><div><p className="forme-kicker">Products used</p><h2>프로젝트에 사용된 시스템</h2></div></div><div className="forme-related-grid">{usedProducts.map((product) => <Link href={`/products/${product.slug}`} key={product.slug}><div><Image src={product.image} alt={product.alt} fill sizes="(min-width: 900px) 33vw, 100vw" /></div><span>{product.category}</span><h3>{product.name}</h3></Link>)}</div></div></section>
      <section className="forme-inline-cta forme-inline-cta-sage"><div className="forme-container"><p>이 프로젝트와 비슷한 공간을 준비하고 있나요?</p><Link className="forme-button forme-button-dark" href="/quote">내 공간 견적 구성 <span aria-hidden="true">↗</span></Link></div></section>
    </FormePageShell>
  );
}
