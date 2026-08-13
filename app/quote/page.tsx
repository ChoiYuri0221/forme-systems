import type { Metadata } from "next";
import { formeProducts } from "@/data/forme";
import { FormePageShell } from "../forme-page-shell";
import { QuoteConfigurator } from "./quote-configurator";

export const metadata: Metadata = {
  title: { absolute: "Quote Configurator | FORME SYSTEMS" },
  description: "제품, 수량과 옵션을 선택하고 FORME SYSTEMS의 예상 프로젝트 금액을 확인해보세요.",
};

export default async function FormeQuotePage({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const requested = (await searchParams).product;
  const initialProduct = formeProducts.some((product) => product.slug === requested) ? requested : undefined;
  return <FormePageShell><section className="forme-quote-page"><div className="forme-container"><header><p className="forme-kicker">Quote configurator</p><h1>필요한 구성만 선택하고<br />예상 비용을 확인하세요.</h1><p>세 단계로 제품과 옵션을 선택하면 현재 기준의 예상 금액을 바로 계산합니다.</p></header><QuoteConfigurator initialProduct={initialProduct} /></div></section></FormePageShell>;
}
