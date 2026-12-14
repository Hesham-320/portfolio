import { withBase } from "../lib/base";

/**
 * Portrait card for the hero. The photograph is a studio shot on a white
 * background, so it is composed onto the site's dark surface (cut-out subject,
 * accent glow behind the head, vignette) and framed with the same border and
 * shadow language as the modules panel. Fixed width/height on the <img> keeps
 * the box reserved before the file loads, so nothing shifts.
 */
export default function HeroPortrait({ name }: { name: string }) {
  return (
    <figure className="portrait-card">
      <img
        src={withBase("/portrait.webp")}
        alt={name}
        width={880}
        height={1100}
        loading="eager"
        decoding="async"
      />
      <style>{`
        .hero-visual-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          min-width: 0;
        }
        .hero-visual-col > .reveal {
          width: 100%;
        }
        .portrait-card {
          position: relative;
          width: clamp(220px, 62%, 272px);
          margin: 0;
          border-radius: var(--radius-lg);
          border: 1px solid var(--line-2);
          background: linear-gradient(180deg, var(--surface-2), var(--surface));
          box-shadow: var(--shadow);
          overflow: hidden;
        }
        .portrait-card::before {
          content: "";
          position: absolute;
          inset: -1px;
          border-radius: inherit;
          background: linear-gradient(160deg, var(--accent-line), transparent 52%);
          -webkit-mask: linear-gradient(#000, #000) content-box, linear-gradient(#000, #000);
          -webkit-mask-composite: xor;
          mask: linear-gradient(#000, #000) content-box, linear-gradient(#000, #000);
          mask-composite: exclude;
          padding: 1px;
          pointer-events: none;
          opacity: 0.85;
          z-index: 2;
        }
        .portrait-card img {
          display: block;
          width: 100%;
          height: auto;
        }
        @media (max-width: 940px) {
          .portrait-card {
            width: min(60%, 230px);
          }
        }
      `}</style>
    </figure>
  );
}
