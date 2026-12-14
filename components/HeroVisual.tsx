import type { Content } from "../content/types";
import { Box, Chart, Cpu, Doc, Factory, Layers, Shield, Spark } from "./Icons";

const NODE_ICONS = [Layers, Box, Chart, Factory, Spark, Shield, Doc, Cpu];

// Odoo modules only. BI belongs to the analytics side, which the panel labels
// separately, so it is never dressed up as a module here.
const MODULES = [
  "Inventory",
  "Purchase",
  "Sales",
  "Manufacturing",
  "Accounting",
  "CRM",
  "HR",
  "POS",
];

export default function HeroVisual({ visual }: { visual: Content["hero"]["visual"] }) {
  const heights = [42, 58, 50, 72, 64, 88, 76];

  return (
    <div className="visual" aria-hidden>
      <style>{`
        .viz-label {
          font-family: var(--font-mono);
          font-size: 9.5px;
          letter-spacing: 0.14em;
          color: var(--muted);
          margin: 2px 0 7px;
        }
        .visual .flow {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
          gap: 7px;
          margin-bottom: 14px;
        }
        .visual .node {
          white-space: normal;
          overflow: visible;
          text-overflow: clip;
          font-size: 10.5px;
          line-height: 1.25;
          padding: 8px 9px;
          min-width: 0;
          gap: 6px;
        }
        .visual .node svg {
          width: 12px;
          height: 12px;
        }
        .visual .kpis {
          grid-template-columns: repeat(auto-fit, minmax(88px, 1fr));
        }
        @media (max-width: 430px) {
          .visual .flow {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 6px;
          }
          .visual .node {
            font-size: 10px;
            padding: 7px 8px;
            gap: 5px;
          }
          .visual .kpi {
            padding: 8px 9px;
          }
          .visual .kpi-v {
            font-size: 13px;
          }
        }
      `}</style>

      <div className="viz-top">
        <span className="viz-dot" />
        <span className="viz-dot" />
        <span className="viz-dot" />
        <span className="viz-tag">{visual.tag}</span>
      </div>

      <div className="viz-label">ODOO MODULES</div>
      <div className="flow">
        {MODULES.map((node, i) => {
          const Icon = NODE_ICONS[i] ?? Cpu;
          return (
            <div className="node" key={node}>
              <Icon />
              {node}
            </div>
          );
        })}
      </div>

      <div className="viz-label">ANALYTICS</div>
      <div className="kpis">
        {visual.kpis.map((kpi) => (
          <div className="kpi" key={kpi.l}>
            <div className="kpi-v num">{kpi.v}</div>
            <div className="kpi-l">{kpi.l}</div>
          </div>
        ))}
      </div>

      <div className="chart">
        <div className="chart-head">
          <span className="chart-title">{visual.chartTitle}</span>
          <span className="chart-legend num">{visual.chartLegend}</span>
        </div>
        <div className="bars">
          {heights.map((h, i) => (
            <div
              key={i}
              className={`bar${i < 2 ? " bar--dim" : ""}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>

      <div className="viz-note">
        <Spark />
        <span>{visual.note}</span>
      </div>
    </div>
  );
}
