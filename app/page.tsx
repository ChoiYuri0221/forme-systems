import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./forme.css";
import { FormeExperience } from "./forme-experience";

export const metadata: Metadata = {
  title: { absolute: "FORME SYSTEMS | Modular Workplace System" },
  description: "공간과 업무 방식에 맞춰 구성하는 모듈형 오피스 가구 시스템 브랜드 포트폴리오입니다.",
};

const products = [
  {
    slug: "axis-desk-system",
    name: "AXIS Desk System",
    description: "개인 업무부터 팀 단위 구성까지 확장되는 데스크 시스템",
    price: "680,000원부터",
    image: "/product-axis-desk.png",
    alt: "애쉬 우드 상판과 차콜 프레임으로 구성된 AXIS 데스크 시스템",
  },
  {
    slug: "grid-storage",
    name: "GRID Storage",
    description: "공간과 수납 목적에 따라 조합하는 모듈형 스토리지",
    price: "420,000원부터",
    image: "/product-grid-storage.png",
    alt: "오픈 선반과 서랍을 조합한 GRID 수납 시스템",
  },
  {
    slug: "frame-meeting-table",
    name: "FRAME Meeting Table",
    description: "인원과 회의 방식에 맞춰 길이를 선택하는 테이블",
    price: "1,200,000원부터",
    image: "/product-frame-table.png",
    alt: "여덟 명이 사용할 수 있는 FRAME 회의 테이블",
  },
  {
    slug: "arc-partition",
    name: "ARC Partition",
    description: "시선은 분리하면서 개방감을 유지하는 패브릭 파티션",
    price: "180,000원부터",
    image: "/product-arc-partition.png",
    alt: "세이지와 클레이 색상의 ARC 패브릭 파티션",
  },
];

const values = [
  { number: "01", title: "Flexible System", description: "인원 변화와 공간 이전에도 모듈을 재구성할 수 있습니다." },
  { number: "02", title: "Clear Pricing", description: "크기, 소재와 옵션을 선택하면 예상 비용을 즉시 확인합니다." },
  { number: "03", title: "Project Support", description: "실측부터 배치, 배송과 설치까지 한 팀이 함께합니다." },
  { number: "04", title: "Responsible Materials", description: "내구성과 유지보수를 고려한 책임 있는 소재를 사용합니다." },
];

const process = [
  { number: "01", title: "Brief", text: "인원, 공간 규모와 원하는 업무 방식을 간단히 알려주세요." },
  { number: "02", title: "Plan", text: "도면을 바탕으로 배치와 모듈 조합, 예상 견적을 제안합니다." },
  { number: "03", title: "Build", text: "확정된 사양에 맞춰 제작하고 일정에 맞게 배송·설치합니다." },
  { number: "04", title: "Adapt", text: "증원이나 이전이 생기면 기존 모듈을 활용해 다시 구성합니다." },
];

export default function FormePage() {
  return (
    <div className="forme-site" id="top">
      <FormeExperience />

      <section className="forme-hero" aria-labelledby="forme-hero-title">
        <Image
          className="forme-hero-image"
          src="/hero-office.png"
          alt="모듈형 데스크 시스템이 설치된 현대적인 오피스"
          fill
          preload
          sizes="100vw"
        />
        <div className="forme-hero-shade" />
        <div className="forme-container forme-hero-content">
          <p className="forme-kicker">Workplace furniture · Seoul</p>
          <h1 id="forme-hero-title"><span>MODULAR</span><span>WORKPLACE</span><span>SYSTEM</span></h1>
          <div className="forme-hero-copy">
            <strong>공간에 맞추는 가구, 일에 맞춰지는 시스템.</strong>
            <p>정해진 규격에 공간을 맞추지 마세요.<br />FORME SYSTEMS는 조직의 규모와 업무 방식에 맞는 구성을 제안합니다.</p>
          </div>
          <div className="forme-hero-actions">
            <Link className="forme-button forme-button-light" href="/products">제품 살펴보기 <span aria-hidden="true">↗</span></Link>
            <Link className="forme-button forme-button-ghost" href="/quote">예상 견적 구성하기 <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <div className="forme-hero-index" aria-hidden="true"><span>01</span><i /><span>05</span></div>
      </section>

      <section className="forme-section forme-products" id="products" aria-labelledby="products-title">
        <div className="forme-container">
          <div className="forme-section-heading forme-reveal">
            <div><p className="forme-kicker">Product system</p><h2 id="products-title">하나의 모듈에서 시작하는<br />다양한 업무 환경</h2></div>
            <Link className="forme-text-link" href="/products">전체 제품 보기 <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="forme-product-grid">
            {products.map((product, index) => (
              <article className="forme-product-card forme-reveal" style={{ "--delay": `${index * 70}ms` } as React.CSSProperties} key={product.name}>
                <Link href={`/products/${product.slug}`} aria-label={`${product.name} 상세 보기`}>
                  <div className="forme-product-image">
                    <Image src={product.image} alt={product.alt} fill sizes="(min-width: 1100px) 25vw, (min-width: 680px) 50vw, 100vw" />
                    <span aria-hidden="true">0{index + 1}</span>
                  </div>
                  <div className="forme-product-body">
                    <h3>{product.name}</h3><i aria-hidden="true">↗</i>
                    <p>{product.description}</p><small>시작 가격 · {product.price}</small>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="forme-section forme-values" aria-labelledby="values-title">
        <div className="forme-container">
          <div className="forme-values-intro forme-reveal">
            <p className="forme-kicker">Why forme</p>
            <h2 id="values-title">제품이 아니라<br />업무 환경을 설계합니다.</h2>
            <p>처음 선택한 가구가 조직의 다음 변화까지 함께할 수 있도록, 구조와 소재 그리고 서비스의 기준을 세웠습니다.</p>
          </div>
          <div className="forme-value-grid">
            {values.map((value, index) => (
              <article className="forme-value-card forme-reveal" style={{ "--delay": `${index * 70}ms` } as React.CSSProperties} key={value.title}>
                <span>{value.number}</span><h3>{value.title}</h3><p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="forme-section forme-projects" id="projects" aria-labelledby="projects-title">
        <div className="forme-container">
          <div className="forme-section-heading forme-section-heading-light forme-reveal">
            <div><p className="forme-kicker">Selected projects</p><h2 id="projects-title">공간의 조건을 읽고<br />일하는 장면을 만듭니다.</h2></div>
            <p className="forme-heading-note">가상의 브랜드 포트폴리오를 위해 구성한 샘플 프로젝트입니다.</p>
          </div>
          <div className="forme-project-grid">
            <article className="forme-project-card forme-project-large forme-reveal">
              <div className="forme-project-image"><Image src="/project-hatch-lab.png" alt="모듈형 데스크와 수납 가구로 구성한 HATCH LAB 오피스" fill sizes="(min-width: 900px) 64vw, 100vw" /></div>
              <div className="forme-project-info"><span>01 · Technology</span><h3><Link href="/projects/hatch-lab">HATCH LAB</Link></h3><p>빠르게 변하는 프로젝트 팀을 위한 48석 모듈형 워크스페이스</p><i aria-hidden="true">↗</i></div>
            </article>
            <article className="forme-project-card forme-project-small forme-reveal">
              <div className="forme-project-image"><Image src="/project-mono-finance.png" alt="회의 테이블과 흡음 패널을 적용한 MONO FINANCE 회의실" fill sizes="(min-width: 900px) 34vw, 100vw" /></div>
              <div className="forme-project-info"><span>02 · Finance</span><h3><Link href="/projects/mono-finance">MONO FINANCE</Link></h3><p>집중과 협업의 균형을 맞춘 임원 회의 공간</p><i aria-hidden="true">↗</i></div>
            </article>
          </div>
        </div>
      </section>

      <section className="forme-section forme-materials" id="materials" aria-labelledby="materials-title">
        <div className="forme-container forme-material-grid">
          <div className="forme-material-image forme-reveal">
            <Image src="/materials-palette.png" alt="애쉬 우드, 차콜 금속, 펠트와 패브릭으로 구성한 FORME 소재 팔레트" fill sizes="(min-width: 800px) 52vw, 100vw" />
            <span>Material palette · 2026</span>
          </div>
          <div className="forme-material-copy forme-reveal">
            <p className="forme-kicker">Materials with purpose</p>
            <h2 id="materials-title">오래 쓰기 위해<br />덜어낸 소재</h2>
            <p>눈에 띄는 장식보다 매일 손이 닿는 감촉과 시간이 지나도 유지되는 내구성을 우선합니다. 교체 가능한 부품과 단일 소재 구성을 통해 수리와 분리를 쉽게 만들었습니다.</p>
            <ul>
              <li><span>01</span><strong>Natural ash</strong><small>밝고 차분한 결의 FSC 인증 목재</small></li>
              <li><span>02</span><strong>Powder-coated steel</strong><small>재활용과 유지보수가 쉬운 금속 프레임</small></li>
              <li><span>03</span><strong>Recycled felt</strong><small>소음을 줄이고 공간에 온도를 더하는 패널</small></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="forme-section forme-process" id="process" aria-labelledby="process-title">
        <div className="forme-container">
          <div className="forme-section-heading forme-reveal">
            <div><p className="forme-kicker">How we work</p><h2 id="process-title">문의부터 설치 이후까지<br />네 단계로 명확하게</h2></div>
            <p className="forme-heading-note">복잡한 가구 선택을 공간에 필요한 결정만 남도록 정리합니다.</p>
          </div>
          <ol className="forme-process-list">
            {process.map((item, index) => (
              <li className="forme-reveal" style={{ "--delay": `${index * 65}ms` } as React.CSSProperties} key={item.number}>
                <span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p>
              </li>
            ))}
          </ol>
          <div className="forme-workshop forme-reveal">
            <Image src="/company-workshop.png" alt="애쉬 우드 상판을 검수하는 FORME 제작자" fill sizes="100vw" />
            <div><span>Made to adapt</span><p>필요한 만큼 만들고,<br />오래 쓸 수 있게 설계합니다.</p></div>
          </div>
        </div>
      </section>

      <section className="forme-quote" id="quote" aria-labelledby="quote-title">
        <div className="forme-container forme-quote-grid">
          <div className="forme-reveal">
            <p className="forme-kicker">Start your project</p>
            <h2 id="quote-title">당신의 공간에는<br />어떤 시스템이 필요할까요?</h2>
          </div>
          <div className="forme-quote-copy forme-reveal">
            <p>공간 규모와 필요한 좌석 수만 알려주셔도 시작할 수 있습니다. 영업일 기준 2일 이내에 기본 구성과 예상 범위를 안내해드립니다.</p>
            <Link className="forme-button forme-button-dark" href="/quote">프로젝트 견적 구성 <span aria-hidden="true">↗</span></Link>
            <small>포트폴리오용 가상 이메일입니다. 실제 문의는 전송하지 마세요.</small>
          </div>
        </div>
      </section>

      <footer className="forme-footer">
        <div className="forme-container forme-footer-main">
          <div><a className="forme-footer-logo" href="#top">forme systems.</a><p>공간과 업무 방식에 맞춰 설계하는<br />모듈형 오피스 가구 시스템</p></div>
          <div className="forme-footer-nav"><span>Explore</span><a href="#products">Products</a><a href="#projects">Projects</a><a href="#materials">Materials</a><a href="#process">Process</a></div>
          <div className="forme-footer-contact"><span>Contact</span><a href="mailto:hello@formesystems.kr">hello@formesystems.kr</a><p>서울특별시 성동구 성수이로 00<br />평일 09:00 — 18:00</p></div>
        </div>
        <div className="forme-container forme-footer-bottom"><p>© 2026 FORME SYSTEMS</p><p>본 사이트는 포트폴리오 목적으로 제작된 가상의 브랜드 사이트입니다.</p><a href="#top">Back to top ↑</a></div>
      </footer>
    </div>
  );
}
