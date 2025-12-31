import { ComponentConfig } from "@measured/puck";

export type StatsProps = {
  stats: Array<{
    label: string;
    value: string;
  }>;
  columns?: number;
  gap?: number;
  id?: string;
};

export const Stats: ComponentConfig<StatsProps> = {
  label: "Stats",
  fields: {
    stats: {
      type: "array",
      label: "Statistics",
      arrayFields: {
        value: { type: "text", label: "Value" },
        label: { type: "text", label: "Label" },
      },
      getItemSummary: (item) => item.label || "Stat",
    },
    columns: {
      type: "number",
      label: "Columns",
      min: 1,
      max: 4,
    },
    gap: {
      type: "number",
      label: "Gap (px)",
    },
  },
  defaultProps: {
    stats: [
      { value: "100%", label: "Uptime" },
      { value: "1M+", label: "Users" },
      { value: "24/7", label: "Support" },
    ],
    columns: 3,
    gap: 24,
  },
  render: ({ stats, columns = 3, gap = 24 }) => {
    return (
      <div style={{ padding: "32px 16px" }}>
        <div
          className="responsive-stats"
          style={{
            "--stats-columns": columns,
            "--stats-gap": `${gap}px`,
          } as React.CSSProperties}
        >
          {stats?.map((stat, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "36px", fontWeight: "bold", marginBottom: "8px" }}>
                {stat.value}
              </div>
              <div style={{ color: "#666", fontSize: "16px" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    );
  },
};
