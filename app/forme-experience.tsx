"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const navigation = [
  { href: "/products", label: "Products" },
  { href: "/projects", label: "Projects" },
  { href: "/#materials", label: "Materials" },
  { href: "/#process", label: "Process" },
];

export function FormeExperience() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".forme-reveal"));
    document.documentElement.classList.add("forme-motion-ready");

    if (reduceMotion) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return () => {
        window.removeEventListener("scroll", handleScroll);
        document.documentElement.classList.remove("forme-motion-ready");
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8%", threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      document.documentElement.classList.remove("forme-motion-ready");
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`forme-header${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-open" : ""}`}>
      <div className="forme-header-inner">
        <Link className="forme-logo" href="/" aria-label="FORME SYSTEMS 메인으로 이동" onClick={closeMenu}>
          forme systems<span aria-hidden="true">.</span>
        </Link>

        <nav className="forme-desktop-nav" aria-label="FORME 주요 메뉴">
          {navigation.map((item) => (
            <Link href={item.href} key={item.href}>{item.label}</Link>
          ))}
        </nav>

        <Link className="forme-header-cta" href="/quote">견적 구성하기 <span aria-hidden="true">↗</span></Link>

        <button
          className="forme-menu-button"
          type="button"
          aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={menuOpen}
          aria-controls="forme-mobile-menu"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span /><span />
        </button>
      </div>

      <div className="forme-mobile-menu" id="forme-mobile-menu" aria-hidden={!menuOpen}>
        <nav aria-label="FORME 모바일 메뉴">
          {navigation.map((item, index) => (
            <Link href={item.href} key={item.href} onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
              <span>0{index + 1}</span>{item.label}<i aria-hidden="true">↗</i>
            </Link>
          ))}
          <Link className="forme-mobile-cta" href="/quote" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>프로젝트 문의하기</Link>
        </nav>
      </div>
    </header>
  );
}
