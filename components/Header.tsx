"use client";

import { useEffect, useState } from "react";
import type { Content } from "../content/types";
import { withBase } from "../lib/base";
import { Arrow, Close, Menu, Moon, Sun } from "./Icons";

type Props = {
  ui: Content["ui"];
  brandName: string;
  brandSub: string;
  lang: "ar" | "en";
  cvHref: string;
};

const NAV: { key: keyof Content["ui"]["nav"]; hash: string }[] = [
  { key: "about", hash: "#about" },
  { key: "expertise", hash: "#expertise" },
  { key: "projects", hash: "#projects" },
  { key: "skills", hash: "#skills" },
  { key: "workflow", hash: "#workflow" },
  { key: "credentials", hash: "#credentials" },
];

export default function Header({ ui, brandName, brandSub, lang, cvHref }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "light" ? "light" : "dark");
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage can be unavailable */
    }
  };

  const rememberLang = () => {
    try {
      localStorage.setItem("lang", lang === "ar" ? "en" : "ar");
    } catch {
      /* ignore */
    }
    setOpen(false);
  };

  return (
    <header className="header" data-scrolled={scrolled}>
      <style>{`
        .brand .brand-avatar {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          object-fit: cover;
          display: block;
          flex: none;
          border: 1px solid var(--accent-line);
          box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent) 12%, transparent);
          background: var(--surface-2);
        }
        .header .brand {
          gap: 13px;
        }
        .header .header-inner {
          height: 80px;
        }
        :root {
          scroll-padding-top: 96px;
        }
        @media (max-width: 640px) {
          .brand .brand-avatar {
            width: 46px;
            height: 46px;
          }
          .header .brand {
            gap: 11px;
          }
          .header .header-inner {
            height: 72px;
          }
          :root {
            scroll-padding-top: 88px;
          }
        }
      `}</style>
      <div className="wrap header-inner">
        <a className="brand" href={withBase("/")} aria-label={brandName}>
          <img
            className="brand-avatar"
            src={withBase("/portrait-avatar.webp")}
            alt=""
            width={320}
            height={320}
            aria-hidden="true"
          />
          <span>
            {brandName}
            <small>{brandSub}</small>
          </span>
        </a>

        <nav className="nav" aria-label={ui.menu}>
          {NAV.map((item) => (
            <a key={item.key} href={item.hash}>
              {ui.nav[item.key]}
            </a>
          ))}
          <a href="#contact">{ui.nav.contact}</a>
        </nav>

        <div className="header-tools">
          <button
            type="button"
            className="tool-btn"
            onClick={toggleTheme}
            aria-label={ui.theme}
            aria-pressed={theme === "light"}
            title={ui.theme}
          >
            {theme === "light" ? <Moon /> : <Sun />}
          </button>

          <a
            className="tool-btn"
            href={withBase(ui.langHref)}
            onClick={rememberLang}
            aria-label={ui.langAria}
            lang={lang === "ar" ? "en" : "ar"}
          >
            {ui.langLabel}
          </a>

          <a className="btn btn--primary btn--sm" href={cvHref}>
            {ui.downloadCv}
            <Arrow style={{ width: 14, height: 14 }} />
          </a>

          <button
            type="button"
            className="tool-btn menu-btn"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? ui.close : ui.menu}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      <div className="mobile-panel" hidden={!open}>
        <div className="wrap">
          {NAV.map((item) => (
            <a key={item.key} href={item.hash} onClick={() => setOpen(false)}>
              {ui.nav[item.key]}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}>
            {ui.nav.contact}
          </a>
          <a href={withBase(ui.langHref)} onClick={rememberLang} lang={lang === "ar" ? "en" : "ar"}>
            {ui.langLabel}
          </a>
        </div>
      </div>
    </header>
  );
}
