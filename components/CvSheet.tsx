import type { Content } from "../content/types";
import { withBase } from "../lib/base";
import { Arrow } from "./Icons";
import PrintButton from "./PrintButton";

export default function CvSheet({ content }: { content: Content }) {
  const { cv, ui, lang } = content;

  return (
    <main className="cv-page">
      <div className="wrap">
        <div className="cv-print-bar">
          <a className="btn btn--ghost btn--sm" href={withBase(lang === "ar" ? "/" : "/en/")}>
            <Arrow style={{ width: 14, height: 14, transform: "scaleX(-1)" }} />
            {cv.back}
          </a>
          <PrintButton label={cv.print} />
        </div>

        <div className="cv-sheet">
          <h1>{cv.title}</h1>
          <div className="cv-role">{cv.role}</div>
          <div className="cv-contact">
            <span>heshamsaleh0008@gmail.com</span>
            <span>+20 100 766 8124</span>
            <span>linkedin.com/in/hesham-saleh-ali-a62b08356</span>
            <span>github.com/heshameldebo1</span>
          </div>

          {cv.sections.map((section) => (
            <section className="cv-section" key={section.title}>
              <h2>{section.title}</h2>
              {section.items.map((item) => (
                <div className="cv-item" key={item.title}>
                  <strong>{item.title}</strong>
                  {item.sub ? <span>{item.sub}</span> : null}
                  {item.text ? <p>{item.text}</p> : null}
                </div>
              ))}
            </section>
          ))}
        </div>

        <p className="muted" style={{ fontSize: 11.5, textAlign: "center", marginTop: 18 }}>
          {ui.downloadCv} · {content.footer.note}
        </p>
      </div>
    </main>
  );
}
