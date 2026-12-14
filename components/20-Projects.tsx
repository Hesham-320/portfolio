"use client";

import { useEffect, useMemo, useState } from "react";
import type { Content } from "../content/types";
import { withBase } from "../lib/base";
import { Arrow, Check } from "./Icons";

type Props = {
  lang: "ar" | "en";
  projects: Content["projects"];
  caseStudy: Content["caseStudy"];
  ui: Content["ui"];
};

type Filter = "all" | "odoo" | "data";

export default function Projects({ lang, projects, caseStudy, ui }: Props) {
  const [filter, setFilter] = useState<Filter>("all");
  const [shotIndex, setShotIndex] = useState<number | null>(null);

  const shots = caseStudy.shots;

  const visible = useMemo(
    () => (filter === "all" ? projects.concepts : projects.concepts.filter((p) => p.kind === filter)),
    [filter, projects.concepts],
  );

  useEffect(() => {
    if (shotIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShotIndex(null);
      if (e.key === "ArrowRight") setShotIndex((i) => (i === null ? i : (i + 1) % shots.length));
      if (e.key === "ArrowLeft")
        setShotIndex((i) => (i === null ? i : (i - 1 + shots.length) % shots.length));
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [shotIndex, shots.length]);

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: ui.all },
    { id: "odoo", label: ui.odoo },
    { id: "data", label: ui.data },
  ];

  return (
    <>
      {/* Delivered case study -------------------------------------- */}
      <article className="case">
        <div className="case-head">
          <div className="case-kicker">
            <span className="mono" style={{ color: "var(--accent-2)" }}>
              {caseStudy.kicker}
            </span>
            <span className="chip chip--accent">{caseStudy.badge}</span>
          </div>
          <h3>{caseStudy.title}</h3>
          <p className="case-sub">{caseStudy.subtitle}</p>
          <div className="case-meta">
            {caseStudy.meta.map((m) => (
              <span className="chip" key={m}>
                {m}
              </span>
            ))}
          </div>
        </div>

        <div className="kpi-strip">
          {caseStudy.kpis.map((k) => (
            <div className="kpi-cell" key={k.l}>
              <div className="v num">{k.v}</div>
              <div className="l">{k.l}</div>
            </div>
          ))}
        </div>

        <div className="case-body">
          <div>
            <div className="block-title">{caseStudy.kicker}</div>
            <p className="block-text">{caseStudy.blocks.overview}</p>
            <div className="block-title" style={{ marginTop: 24 }}>
              {ui.problem}
            </div>
            <p className="block-text">{caseStudy.blocks.problem}</p>
          </div>

          <div>
            <div className="block-title">{caseStudy.approachLabel}</div>
            <ol className="steps-list">
              {caseStudy.approach.map((step, i) => (
                <li key={step.title}>
                  <span className="n num">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <strong>{step.title}</strong>
                    {step.text}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="case-body" style={{ borderBottom: "1px solid var(--line)" }}>
          <div>
            <div className="block-title">{caseStudy.roleLabel}</div>
            <p className="block-text">{caseStudy.role}</p>
            <div className="block-title" style={{ marginTop: 22 }}>
              {caseStudy.toolsLabel}
            </div>
            <div className="chips">
              {caseStudy.tools.map((t) => (
                <span className="chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="block-title">{lang === "ar" ? "القيمة" : "Business value"}</div>
            <ul className="bullets">
              {caseStudy.blocks.value.map((v) => (
                <li key={v}>
                  <Check />
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="shots-block">
          <div className="block-title">{caseStudy.shotsLabel}</div>
          <div className="shots">
            {shots.map((shot, i) => (
              <button
                type="button"
                className="shot"
                key={shot.src}
                onClick={() => setShotIndex(i)}
                aria-label={shot.caption}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={withBase(shot.src)} alt={shot.alt} loading="lazy" width={1600} height={1000} />
                <span>{shot.caption}</span>
              </button>
            ))}
          </div>
          <p className="muted" style={{ fontSize: 12, marginTop: 12 }}>
            {ui.shotHint}
          </p>
        </div>

        <div className="case-foot">
          <p className="case-note">{caseStudy.note}</p>
          <a className="btn btn--ghost btn--sm" href="#contact">
            {ui.contactCta}
            <Arrow style={{ width: 14, height: 14 }} />
          </a>
        </div>
      </article>

      {/* Concepts --------------------------------------------------- */}
      <div className="filters" role="group" aria-label={projects.kicker}>
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className="filter"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="proj-grid">
        {visible.map((p) => (
          <article className="card card--lift proj" key={p.id}>
            <div className="proj-top">
              <span className="proj-kind">{p.kind === "odoo" ? "Odoo ERP" : ui.data}</span>
              <span className="status">
                <i />
                {projects.conceptLabel}
              </span>
            </div>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <dl>
              <div>
                <dt>{ui.problem}</dt>
                <dd>{p.problem}</dd>
              </div>
              <div>
                <dt>{ui.approach}</dt>
                <dd>
                  <ul className="mini-list">
                    {p.approach.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
            <div className="chips">
              {p.tools.map((t) => (
                <span className="chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}

        <article className="card proj--cta proj">
          <div>
            <span className="proj-kind">{projects.cta.kind}</span>
            <h3>{projects.cta.title}</h3>
            <p>{projects.cta.text}</p>
          </div>
          <a className="btn btn--primary btn--sm" href="#contact">
            {ui.contactCta}
            <Arrow style={{ width: 14, height: 14 }} className="flip" />
          </a>
        </article>
      </div>

      <p className="muted" style={{ fontSize: 12.5, marginTop: 18, maxWidth: "70ch" }}>
        {projects.note}
      </p>

      {/* Lightbox --------------------------------------------------- */}
      {shotIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={ui.shotHint}
          onClick={() => setShotIndex(null)}
        >
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={withBase(shots[shotIndex].src)} alt={shots[shotIndex].alt} />
            <div className="lightbox-bar">
              <button
                type="button"
                onClick={() => setShotIndex((i) => (i === null ? i : (i - 1 + shots.length) % shots.length))}
                aria-label={ui.prev}
              >
                ‹
              </button>
              <p>{shots[shotIndex].caption}</p>
              <button
                type="button"
                onClick={() => setShotIndex((i) => (i === null ? i : (i + 1) % shots.length))}
                aria-label={ui.next}
              >
                ›
              </button>
              <button type="button" onClick={() => setShotIndex(null)} aria-label={ui.closeLightbox}>
                ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
