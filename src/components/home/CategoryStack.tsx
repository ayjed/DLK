"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { Container } from "@/components/ui/Container";

const categories = [
  { name: "Footwear", href: "/product-category/footwear", photo: "/images/industrial-boots.webp", position: "center 57%" },
  { name: "Safety & PPE", href: "/product-category/personal-protective-equipment-ppe", photo: "/images/ppe-worksite.webp", position: "center 37%" },
  { name: "Uniforms", href: "/product-category/garments", photo: "/images/products/private-security-uniform-for-security-guard.webp", position: "center 30%" },
  { name: "Bags", href: "/product-category/bags-2", photo: "/images/products/african-multipurpose-bags.webp", position: "center" },
];

export function CategoryStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame) return;

    const cards = Array.from(section.querySelectorAll<HTMLAnchorElement>(".category-stack-card"));
    const tabs = Array.from(section.querySelectorAll<HTMLButtonElement>(".category-stack-step"));
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 480px)");
    const header = document.querySelector("body header");
    const last = cards.length - 1;
    let raf = 0;
    let active = -1;

    function draw() {
      if (!section || !frame) return;
      const top = header?.getBoundingClientRect().height ?? 0;
      section.style.setProperty("--stack-top", `${top}px`);
      const travel = section.offsetHeight - frame.offsetHeight;
      const progress = Math.min(last, Math.max(0,
        ((top - section.getBoundingClientRect().top) / Math.max(travel, 1)) * last
      ));
      const next = Math.round(progress);

      for (const [index, card] of cards.entries()) {
        const distance = index - progress;
        const prominence = Math.max(0, 1 - Math.abs(distance));
        const advance = Math.min(1, Math.max(0, distance));
        card.style.setProperty("--offset", String(index));
        card.style.setProperty("--advance", String(advance));
        card.style.setProperty("--prominence", String(prominence));
        card.style.setProperty("--depth", String(Math.min(Math.abs(distance), 3)));
        card.style.setProperty("--parallax", String(Math.max(-3, Math.min(3, distance))));
        card.style.zIndex = String(index === next ? cards.length + 1 : index + 1);
        if (active !== next) {
          card.tabIndex = index === next ? 0 : -1;
          card.toggleAttribute("data-front", index === next);
          if (index === next) tabs[index].setAttribute("aria-current", "true");
          else tabs[index].removeAttribute("aria-current");
        }
      }
      active = next;
    }

    function schedule() {
      cancelAnimationFrame(raf);
      if (motion.matches) raf = requestAnimationFrame(draw);
    }

    function syncMotion() {
      if (!section) return;
      section.toggleAttribute("data-stacked", motion.matches);
      active = -1;
      if (motion.matches) draw();
      else {
        cancelAnimationFrame(raf);
        cards.forEach((card) => {
          card.removeAttribute("tabindex");
          card.removeAttribute("data-front");
        });
      }
    }

    const resize = new ResizeObserver(schedule);
    if (header) resize.observe(header);
    resize.observe(frame);
    motion.addEventListener("change", syncMotion);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    syncMotion();

    return () => {
      resize.disconnect();
      cancelAnimationFrame(raf);
      motion.removeEventListener("change", syncMotion);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  function goToCategory(index: number) {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame) return;
    const top = Number.parseFloat(getComputedStyle(frame).top) || 0;
    const travel = section.offsetHeight - frame.offsetHeight;
    window.scrollTo({
      top: window.scrollY + section.getBoundingClientRect().top - top
        + travel * index / (categories.length - 1),
      behavior: "smooth",
    });
  }

  return (
    <section ref={sectionRef} id="product-categories" aria-labelledby="category-stack-title" className="category-stack scroll-mt-32">
      <div ref={frameRef} className="category-stack-frame">
        <Container className="category-stack-content">
          <div className="category-stack-heading">
            <h2 id="category-stack-title">Explore the range</h2>
            <a href="#manufacturing" className="category-stack-skip">
              Skip to manufacturing <ArrowDown aria-hidden="true" size={15} />
            </a>
          </div>
          <div className="category-stack-stage">
            {categories.map((category) => (
              <Link key={category.href} href={category.href} className="category-stack-card">
                <Image src={category.photo} alt="" fill sizes="(max-width: 639px) 84vw, (max-width: 1280px) 64vw, 770px" style={{ objectPosition: category.position }} />
                <div className="category-stack-caption">
                  <h3>{category.name}</h3>
                  <span>Explore category <ArrowUpRight aria-hidden="true" size={18} /></span>
                </div>
              </Link>
            ))}
          </div>
          <div className="category-stack-controls" role="group" aria-label="Choose a category">
            {categories.map(({ name }, index) => (
              <button key={name} type="button" className="category-stack-step" onClick={() => goToCategory(index)}>
                {name}
              </button>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
