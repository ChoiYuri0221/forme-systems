import Link from "next/link";

export function FormeFooter() {
  return (
    <footer className="forme-footer">
      <div className="forme-container forme-footer-main">
        <div><Link className="forme-footer-logo" href="/">forme systems.</Link><p>공간과 업무 방식에 맞춰 설계하는<br />모듈형 오피스 가구 시스템</p></div>
        <div className="forme-footer-nav"><span>Explore</span><Link href="/products">Products</Link><Link href="/projects">Projects</Link><Link href="/#materials">Materials</Link><Link href="/#process">Process</Link></div>
        <div className="forme-footer-contact"><span>Contact</span><Link href="/quote">견적 구성하기</Link><a href="mailto:hello@formesystems.kr">hello@formesystems.kr</a><p>서울특별시 성동구 성수이로 00<br />평일 09:00 — 18:00</p></div>
      </div>
      <div className="forme-container forme-footer-bottom"><p>© 2026 FORME SYSTEMS</p><p>본 사이트는 포트폴리오 목적으로 제작된 가상의 브랜드 사이트입니다.</p><Link href="/">Back to home ↑</Link></div>
    </footer>
  );
}
