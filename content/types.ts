export type Kind = "odoo" | "data";

export type Concept = {
  id: string;
  kind: Kind;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  tools: string[];
};

export type Shot = { src: string; caption: string; alt: string };

export type CaseStep = { title: string; text: string };

export type Content = {
  lang: "ar" | "en";
  dir: "rtl" | "ltr";
  meta: {
    title: string;
    description: string;
    ogLocale: string;
    keywords: string[];
  };
  ui: {
    skip: string;
    menu: string;
    close: string;
    theme: string;
    langLabel: string;
    langHref: string;
    langAria: string;
    nav: {
      about: string;
      expertise: string;
      projects: string;
      skills: string;
      workflow: string;
      credentials: string;
      contact: string;
    };
    viewProjects: string;
    downloadCv: string;
    contactCta: string;
    all: string;
    odoo: string;
    data: string;
    concept: string;
    problem: string;
    approach: string;
    tools: string;
    shotHint: string;
    closeLightbox: string;
    prev: string;
    next: string;
    available: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    sub: string;
    facts: { v: string; l: string }[];
    visual: {
      tag: string;
      nodes: string[];
      kpis: { v: string; l: string }[];
      chartTitle: string;
      chartLegend: string;
      note: string;
    };
  };
  about: {
    kicker: string;
    title: string;
    body: string[];
    highlights: string[];
  };
  expertise: {
    kicker: string;
    title: string;
    lead: string;
    erp: {
      title: string;
      sub: string;
      text: string;
      modulesLabel: string;
      modules: string[];
      caps: string[];
    };
    data: {
      title: string;
      sub: string;
      text: string;
      stackLabel: string;
      stack: string[];
      caps: string[];
    };
  };
  projects: {
    kicker: string;
    title: string;
    lead: string;
    note: string;
    conceptLabel: string;
    cta: { kind: string; title: string; text: string };
    concepts: Concept[];
  };
  caseStudy: {
    kicker: string;
    badge: string;
    title: string;
    subtitle: string;
    meta: string[];
    kpis: { v: string; l: string }[];
    blocks: { overview: string; problem: string; objectives: string[]; value: string[] };
    approachLabel: string;
    approach: CaseStep[];
    toolsLabel: string;
    tools: string[];
    shotsLabel: string;
    shots: Shot[];
    roleLabel: string;
    role: string;
    note: string;
  };
  skills: {
    kicker: string;
    title: string;
    lead: string;
    groups: { title: string; items: string[] }[];
  };
  workflow: {
    kicker: string;
    title: string;
    lead: string;
    steps: { title: string; text: string }[];
  };
  credentials: {
    kicker: string;
    title: string;
    lead: string;
    items: { tag: string; title: string; org: string; text: string }[];
    placeholder: { tag: string; title: string; text: string };
  };
  contact: {
    kicker: string;
    title: string;
    text: string;
    links: { key: string; label: string; value: string; href: string }[];
  };
  footer: { note: string; built: string };
  cv: {
    title: string;
    role: string;
    print: string;
    back: string;
    sections: { title: string; items: { title: string; sub?: string; text?: string }[] }[];
  };
};
