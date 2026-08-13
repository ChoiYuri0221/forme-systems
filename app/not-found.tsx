import Link from "next/link";
import "./forme.css";

export default function NotFound() {
  return <div className="forme-site"><section className="forme-page-hero forme-page-hero-light"><div className="forme-container"><p className="forme-kicker">404 · Not found</p><div className="forme-page-title-row"><h1>Page not<br />found.</h1><div><p>요청한 페이지를 찾을 수 없습니다.</p><Link className="forme-button forme-button-dark" href="/">메인으로 돌아가기 →</Link></div></div></div></section></div>;
}
