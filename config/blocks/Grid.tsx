import { ComponentConfig, Slot } from "@measured/puck";

export type GridProps = {
  numColumns: number;
  gap: number;
  items: Slot;
  id?: string;
};

export const Grid: ComponentConfig<GridProps> = {
  label: "Grid",
  fields: {
    numColumns: {
      type: "number",
      label: "Columns",
      min: 1,
      max: 12,
    },
    gap: {
      type: "number",
      label: "Gap (px)",
      min: 0,
    },
    items: {
      type: "slot",
    },
  },
  defaultProps: {
    numColumns: 3,
    gap: 24,
    items: [],
  },
  render: ({ gap, numColumns, items: Items }) => {
    return (
      <div style={{ padding: "16px" }}>
        <Items
          className="responsive-grid"
          style={{
            "--grid-gap": `${gap}px`,
            "--grid-columns": numColumns,
          } as React.CSSProperties}
        />
      </div>
    );
  },
};
