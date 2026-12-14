import type { Content } from "../content/types";
import { Box, Chart, Cpu, Factory, Layers, Shield, Spark } from "./Icons";

const NODE_ICONS = [Chart, Box, Layers, Spark, Factory, Shield];

export default function HeroVisual({ visual }: { visual: Content["hero"]["visual"] }) {
  const heights = [42, 58, 50, 72, 64, 88, 76];

  return (
    <div className="visual" aria-hidden>
      <div className="viz-top">
        <span className="viz-dot" />
        <span className="viz-dot" />
        <span className="viz-dot" />
        <span className="viz-tag">{visual.tag}</span>
      </div>

      <div className="flow">
        {visual.nodes.map((node, i) => {
          const Icon = NODE_ICONS[i] ?? Cpu;
          return (
            <div className="node" key={node}>
              <Icon />
              {node}
            </div>
          );
        })}
      </div>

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
