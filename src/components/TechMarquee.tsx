import { TECH } from "@/lib/content";

// Infinite scrolling tech strip. List 2 baar render hoti hai taaki -50% par seamless loop ho.
const ITEMS = [...TECH, "WhatsApp API"];

export default function TechMarquee() {
  const row = (suffix: string) =>
    ITEMS.map((t) => (
      <span key={`${suffix}-${t}`} className="marquee-item">
        <span>{t}</span>
        <span className="marquee-dot" aria-hidden="true">
          ◆
        </span>
      </span>
    ));

  return (
    <div className="marquee-section" aria-label="Technologies I work with">
      <div className="marquee-track">
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}