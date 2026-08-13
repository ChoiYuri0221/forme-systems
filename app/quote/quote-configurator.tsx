"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { formeProducts, formatFormePrice } from "@/data/forme";

const regions = [
  { value: "seoul", label: "서울", multiplier: 1 },
  { value: "capital", label: "경기·인천", multiplier: 1.05 },
  { value: "other", label: "그 외 지역", multiplier: 1.12 },
];

export function QuoteConfigurator({ initialProduct }: { initialProduct?: string }) {
  const safeInitial = formeProducts.some((product) => product.slug === initialProduct) ? initialProduct! : formeProducts[0].slug;
  const [step, setStep] = useState(1);
  const [productSlug, setProductSlug] = useState(safeInitial);
  const [quantity, setQuantity] = useState(4);
  const [optionIndex, setOptionIndex] = useState(0);
  const [region, setRegion] = useState("seoul");
  const [installation, setInstallation] = useState(true);

  const product = formeProducts.find((item) => item.slug === productSlug) ?? formeProducts[0];
  const regionInfo = regions.find((item) => item.value === region) ?? regions[0];
  const estimate = useMemo(() => {
    const optionRate = 1 + optionIndex * 0.05;
    const productsTotal = Math.round(product.price * quantity * optionRate);
    const installTotal = installation ? 180000 + quantity * 25000 : 0;
    return Math.round((productsTotal + installTotal) * regionInfo.multiplier / 1000) * 1000;
  }, [installation, optionIndex, product.price, quantity, regionInfo.multiplier]);

  const chooseProduct = (slug: string) => {
    setProductSlug(slug);
    setOptionIndex(0);
  };

  return (
    <div className="forme-configurator">
      <div className="forme-config-progress" aria-label={`견적 구성 ${step}단계 중 3단계`}><span className={step >= 1 ? "is-active" : ""}>01 제품</span><i /><span className={step >= 2 ? "is-active" : ""}>02 옵션</span><i /><span className={step >= 3 ? "is-active" : ""}>03 견적</span></div>

      <div className="forme-config-layout">
        <div className="forme-config-panel">
          {step === 1 && <section aria-labelledby="quote-step-one"><p className="forme-kicker">Step 01</p><h2 id="quote-step-one">어떤 시스템이<br />필요한가요?</h2><div className="forme-config-products">{formeProducts.map((item) => <button className={item.slug === productSlug ? "is-selected" : ""} type="button" onClick={() => chooseProduct(item.slug)} key={item.slug}><span>{item.category}</span><strong>{item.name}</strong><small>{formatFormePrice(item.price)}원부터</small><i aria-hidden="true" /></button>)}</div><button className="forme-config-next" type="button" onClick={() => setStep(2)}>옵션 선택하기 <span aria-hidden="true">→</span></button></section>}

          {step === 2 && <section aria-labelledby="quote-step-two"><p className="forme-kicker">Step 02</p><h2 id="quote-step-two">수량과 옵션을<br />선택해 주세요.</h2><div className="forme-config-fields"><fieldset><legend>수량</legend><div className="forme-quantity"><button type="button" aria-label="수량 줄이기" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>−</button><strong>{quantity}<small>개</small></strong><button type="button" aria-label="수량 늘리기" onClick={() => setQuantity((value) => Math.min(50, value + 1))}>＋</button></div></fieldset><fieldset><legend>마감 또는 구성</legend><div className="forme-choice-row">{product.options.map((option, index) => <button className={optionIndex === index ? "is-selected" : ""} type="button" key={option} onClick={() => setOptionIndex(index)}>{option}{index > 0 && <small>+{index * 5}%</small>}</button>)}</div></fieldset><fieldset><legend>배송 지역</legend><div className="forme-choice-row">{regions.map((item) => <button className={region === item.value ? "is-selected" : ""} type="button" key={item.value} onClick={() => setRegion(item.value)}>{item.label}</button>)}</div></fieldset><label className="forme-install-toggle"><input type="checkbox" checked={installation} onChange={(event) => setInstallation(event.target.checked)} /><span>현장 배송·설치 포함</span><small>기본 설치비와 수량별 작업비가 반영됩니다.</small></label></div><div className="forme-config-actions"><button type="button" onClick={() => setStep(1)}>← 이전</button><button className="forme-config-next" type="button" onClick={() => setStep(3)}>예상 견적 확인 <span aria-hidden="true">→</span></button></div></section>}

          {step === 3 && <section aria-labelledby="quote-step-three"><p className="forme-kicker">Step 03</p><h2 id="quote-step-three">기본 구성이<br />완성됐습니다.</h2><div className="forme-estimate-card"><span>Estimated total</span><strong>{formatFormePrice(estimate)}원</strong><small>부가세 별도 · 실제 공간 조건과 옵션 확인 후 최종 견적이 달라질 수 있습니다.</small></div><dl className="forme-estimate-list"><div><dt>제품</dt><dd>{product.name}</dd></div><div><dt>수량</dt><dd>{quantity}개</dd></div><div><dt>옵션</dt><dd>{product.options[optionIndex]}</dd></div><div><dt>배송</dt><dd>{regionInfo.label} · {installation ? "설치 포함" : "설치 제외"}</dd></div></dl><div className="forme-demo-notice"><strong>포트폴리오 데모 안내</strong><p>현재는 금액 계산까지만 작동하며 개인정보나 견적 요청은 저장되지 않습니다.</p></div><div className="forme-config-actions"><button type="button" onClick={() => setStep(2)}>← 옵션 수정</button><Link className="forme-config-next" href="/products">제품 더 살펴보기 <span aria-hidden="true">↗</span></Link></div></section>}
        </div>

        <aside className="forme-config-summary"><div className="forme-config-summary-image" style={{ backgroundImage: `url(${product.image})` }} /><span>Current selection</span><h3>{product.name}</h3><p>{product.summary}</p><dl><div><dt>Base price</dt><dd>{formatFormePrice(product.price)}원</dd></div><div><dt>Quantity</dt><dd>{quantity}</dd></div></dl><div className="forme-config-live-total"><span>현재 예상 금액</span><strong>{formatFormePrice(estimate)}원</strong></div></aside>
      </div>
    </div>
  );
}
