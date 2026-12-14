import type { Content } from "../content/types";
import { withBase } from "../lib/base";
import Header from "./Header";
import HeroVisual from "./HeroVisual";
import Projects from "./Projects";
import Reveal from "./Reveal";
import {
  Arrow,
  Box,
  Chart,
  Check,
  Doc,
  Factory,
  Github,
  Layers,
  Linkedin,
  Mail,
  Shield,
  Spark,
  Whatsapp,
} from "./Icons";

const MODULE_ICONS = [Layers, Chart, Box, Shield, Factory, Check, Spark, Doc];

function contactIcon(key: string) {
  switch (key) {
    case "email":
      return <Mail />;
    case "whatsapp":
      return <Whatsapp />;
    case "linkedin":
      return <Linkedin />;
    default:
      return <Github />;
  }
}

export default function Portfolio({
  content,
  cvHref,
}: {
  content: Content;
  cvHref: string;
}) {
  const { ui, hero, about, expertise, projects, caseStudy, skills, workflow, credentials, contact, footer, lang } =
    content;

  const brandName = lang === "ar" ? "هشام صالح" : "Hesham Saleh";

  return (
    <>
      <a className="skip" href="#main">
        {ui.skip}
      </a>

      <Header ui={ui} brandName={brandName} brandSub="Odoo · Data" lang={lang} cvHref={cvHref} />

      <main id="main">
        {/* 01 — Hero ------------------------------------------------- */}
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <span className="hero-eyebrow">
                <span className="live" />
                {hero.eyebrow}
              </span>

              <h1>
                {hero.title}
                <br />
                <span className="accent">{hero.titleAccent}</span>
              </h1>

              <p className="hero-sub">{hero.sub}</p>

              <div className="hero-ctas">
                <a className="btn btn--primary" href="#projects">
                  {ui.viewProjects}
                  <Arrow style={{ width: 16, height: 16 }} className="flip" />
                </a>
                <a className="btn btn--ghost" href={cvHref}>
                  <Doc style={{ width: 16, height: 16 }} />
                  {ui.downloadCv}
                </a>
              </div>

              <div className="hero-socials">
                <a
                  className="icon-link"
                  href="https://github.com/heshameldebo1"
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub"
                >
                  <Github />
                </a>
                <a
                  className="icon-link"
                  href="https://www.linkedin.com/in/hesham-saleh-ali-a62b08356"
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn"
                >
                  <Linkedin />
                </a>
                <a
                  className="icon-link"
                  href="mailto:heshamsaleh0008@gmail.com"
                  aria-label={lang === "ar" ? "البريد الإلكتروني" : "Email"}
                >
                  <Mail />
                </a>
              </div>

              <div className="hero-facts">
                {hero.facts.map((f) => (
                  <div key={f.l}>
                    <div className="fact-v num">{f.v}</div>
                    <div className="fact-l">{f.l}</div>
                  </div>
                ))}
              </div>

              <p className="muted" style={{ fontSize: 12.5, marginTop: 18 }}>
                <span
                  style={{
                    display: "inline-block",
                    width: 6,
                    height: 6,
                    borderRadius: 999,
                    background: "var(--accent)",
                    marginInlineEnd: 8,
                    verticalAlign: "middle",
                  }}
                />
                {ui.available}
              </p>
            </div>

            <Reveal>
              <HeroVisual visual={hero.visual} />
            </Reveal>
          </div>
        </section>

        {/* 02 — About ------------------------------------------------ */}
        <section className="section section--divided" id="about">
          <div className="wrap">
            <Reveal>
              <div className="sec-head">
                <div className="sec-kicker">
                  <span className="mono">02</span>
                  <span className="mono" style={{ color: "var(--text-2)" }}>
                    {about.kicker}
                  </span>
                </div>
                <h2 className="sec-title">{about.title}</h2>
              </div>
            </Reveal>

            <div className="about-grid">
              <Reveal className="about-body">
                <div>
                  {about.body.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={80}>
                <ul className="about-list">
                  {about.highlights.map((h) => (
                    <li key={h}>
                      <Check />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 03 — Expertise -------------------------------------------- */}
        <section className="section section--divided" id="expertise">
          <div className="wrap">
            <Reveal>
              <div className="sec-head">
                <div className="sec-kicker">
                  <span className="mono">03</span>
                  <span className="mono" style={{ color: "var(--text-2)" }}>
                    {expertise.kicker}
                  </span>
                </div>
                <h2 className="sec-title">{expertise.title}</h2>
                <p className="sec-lead">{expertise.lead}</p>
              </div>
            </Reveal>

            <div className="exp-grid">
              <Reveal className="card exp-card">
                <div>
                  <div className="exp-head">
                    <span className="exp-icon">
                      <Layers />
                    </span>
                    <div>
                      <h3 className="exp-title">{expertise.erp.title}</h3>
                      <div className="exp-sub">{expertise.erp.sub}</div>
                    </div>
                  </div>
                  <p className="exp-text">{expertise.erp.text}</p>

                  <div className="block-title" style={{ marginTop: 22 }}>
                    {expertise.erp.modulesLabel}
                  </div>
                  <div className="module-grid">
                    {expertise.erp.modules.map((m, i) => {
                      const Icon = MODULE_ICONS[i % MODULE_ICONS.length];
                      return (
                        <div className="module" key={m}>
                          <Icon />
                          {m}
                        </div>
                      );
                    })}
                  </div>

                  <div className="chips">
                    {expertise.erp.caps.map((c) => (
                      <span className="chip" key={c}>
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal className="card exp-card" delay={90}>
                <div>
                  <div className="exp-head">
                    <span className="exp-icon">
                      <Chart />
                    </span>
                    <div>
                      <h3 className="exp-title">{expertise.data.title}</h3>
                      <div className="exp-sub">{expertise.data.sub}</div>
                    </div>
                  </div>
                  <p className="exp-text">{expertise.data.text}</p>

                  <div className="block-title" style={{ marginTop: 22 }}>
                    {expertise.data.stackLabel}
                  </div>
                  <div className="stack-row">
                    {expertise.data.stack.map((s) => (
                      <span className="stack-item" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="chips">
                    {expertise.data.caps.map((c) => (
                      <span className="chip" key={c}>
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 04 — Projects --------------------------------------------- */}
        <section className="section section--divided" id="projects">
          <div className="wrap">
            <Reveal>
              <div className="sec-head">
                <div className="sec-kicker">
                  <span className="mono">04</span>
                  <span className="mono" style={{ color: "var(--text-2)" }}>
                    {projects.kicker}
                  </span>
                </div>
                <h2 className="sec-title">{projects.title}</h2>
                <p className="sec-lead">{projects.lead}</p>
              </div>
            </Reveal>

            <Projects lang={lang} projects={projects} caseStudy={caseStudy} ui={ui} />
          </div>
        </section>

        {/* 05 — Skills ----------------------------------------------- */}
        <section className="section section--divided" id="skills">
          <div className="wrap">
            <Reveal>
              <div className="sec-head">
                <div className="sec-kicker">
                  <span className="mono">05</span>
                  <span className="mono" style={{ color: "var(--text-2)" }}>
                    {skills.kicker}
                  </span>
                </div>
                <h2 className="sec-title">{skills.title}</h2>
                <p className="sec-lead">{skills.lead}</p>
              </div>
            </Reveal>

            <div className="skill-cols">
              {skills.groups.map((g, gi) => (
                <Reveal className="card skill-group" key={g.title} delay={gi * 70}>
                  <div>
                    <h3>
                      {gi === 0 ? <Layers /> : gi === 1 ? <Chart /> : <Spark />}
                      {g.title}
                    </h3>
                    <ul className="skill-list">
                      {g.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 06 — Workflow --------------------------------------------- */}
        <section className="section section--divided" id="workflow">
          <div className="wrap">
            <Reveal>
              <div className="sec-head">
                <div className="sec-kicker">
                  <span className="mono">06</span>
                  <span className="mono" style={{ color: "var(--text-2)" }}>
                    {workflow.kicker}
                  </span>
                </div>
                <h2 className="sec-title">{workflow.title}</h2>
                <p className="sec-lead">{workflow.lead}</p>
              </div>
            </Reveal>

            <Reveal>
              <div className="steps">
                {workflow.steps.map((s, i) => (
                  <div className="step" key={s.title}>
                    <span className="step-n num">{String(i + 1).padStart(2, "0")}</span>
                    <h4>{s.title}</h4>
                    <p>{s.text}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 07 — Credentials ------------------------------------------ */}
        <section className="section section--divided" id="credentials">
          <div className="wrap">
            <Reveal>
              <div className="sec-head">
                <div className="sec-kicker">
                  <span className="mono">07</span>
                  <span className="mono" style={{ color: "var(--text-2)" }}>
                    {credentials.kicker}
                  </span>
                </div>
                <h2 className="sec-title">{credentials.title}</h2>
                <p className="sec-lead">{credentials.lead}</p>
              </div>
            </Reveal>

            <div className="cred-grid">
              {credentials.items.map((item, i) => (
                <Reveal className="card cred" key={item.title} delay={i * 70}>
                  <div>
                    <div className="cred-tag">{item.tag}</div>
                    <h3>{item.title}</h3>
                    <div className="cred-org">{item.org}</div>
                    <p className="cred-text">{item.text}</p>
                  </div>
                </Reveal>
              ))}

              <Reveal className="card cred cred--placeholder" delay={140}>
                <div>
                  <div className="cred-tag">{credentials.placeholder.tag}</div>
                  <h3>{credentials.placeholder.title}</h3>
                  <p className="cred-text">{credentials.placeholder.text}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 08 — Contact ---------------------------------------------- */}
        <section className="section section--divided" id="contact">
          <div className="wrap">
            <Reveal>
              <div className="contact">
                <div className="mono" style={{ marginBottom: 14 }}>
                  08 — {contact.kicker}
                </div>
                <h2>{contact.title}</h2>
                <p>{contact.text}</p>

                <div className="contact-actions">
                  <a className="btn btn--primary" href="mailto:heshamsaleh0008@gmail.com">
                    <Mail style={{ width: 16, height: 16 }} />
                    {contact.links[0].value}
                  </a>
                  <a
                    className="btn btn--ghost"
                    href="https://wa.me/201007668124"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <Whatsapp style={{ width: 16, height: 16 }} />
                    WhatsApp
                  </a>
                </div>

                <div className="contact-links">
                  {contact.links.map((l) => (
                    <a
                      className="contact-link"
                      key={l.key}
                      href={l.href}
                      target={l.href.startsWith("http") ? "_blank" : undefined}
                      rel={l.href.startsWith("http") ? "noreferrer noopener" : undefined}
                    >
                      {contactIcon(l.key)}
                      <span>
                        <span className="k">{l.label}</span>
                        <span className="v">{l.value}</span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span>{footer.note}</span>
          <span>
            <a href={withBase("/")}>{brandName}</a> · {footer.built}
          </span>
        </div>
      </footer>
    </>
  );
}
