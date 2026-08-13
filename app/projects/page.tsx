import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { formeProjects } from "@/data/forme";
import { FormePageShell } from "../forme-page-shell";

export const metadata: Metadata = {
  title: { absolute: "Projects | FORME SYSTEMS" },
  description: "공간의 조건과 조직의 업무 방식을 반영한 FORME SYSTEMS의 오피스 프로젝트를 살펴보세요.",
};

export default function FormeProjectsPage() {
  return (
    <FormePageShell>
      <section className="forme-page-hero forme-page-hero-dark">
        <div className="forme-container"><p className="forme-kicker">Selected work · 2026</p><div className="forme-page-title-row"><h1>Spaces for<br />real work.</h1><p>사진을 위한 공간이 아니라 실제로 일하는 사람을 위한 공간. 조직의 규모, 집중과 협업의 방식을 가구 시스템으로 번역합니다.</p></div></div>
      </section>
      <section className="forme-project-listing">
        <div className="forme-container">
          {formeProjects.map((project, index) => (
            <article className={`forme-project-row forme-reveal${index % 2 ? " is-reverse" : ""}`} key={project.slug}>
              <Link className="forme-project-row-image" href={`/projects/${project.slug}`}><Image src={project.image} alt={project.alt} fill sizes="(min-width: 900px) 64vw, 100vw" /><span>0{index + 1}</span></Link>
              <div className="forme-project-row-copy"><p>{project.sector} · {project.location}</p><h2><Link href={`/projects/${project.slug}`}>{project.title}</Link></h2><strong>{project.summary}</strong><dl><div><dt>Area</dt><dd>{project.area}</dd></div><div><dt>Seats</dt><dd>{project.seats}</dd></div><div><dt>Year</dt><dd>{project.year}</dd></div></dl><Link className="forme-text-link" href={`/projects/${project.slug}`}>프로젝트 보기 <span aria-hidden="true">↗</span></Link></div>
            </article>
          ))}
        </div>
      </section>
      <section className="forme-inline-cta forme-inline-cta-sage"><div className="forme-container"><p>새로운 공간을 준비하고 있나요?</p><Link className="forme-button forme-button-dark" href="/quote">프로젝트 견적 구성 <span aria-hidden="true">↗</span></Link></div></section>
    </FormePageShell>
  );
}
