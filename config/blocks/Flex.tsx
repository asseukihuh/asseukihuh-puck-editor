import { ComponentConfig, Slot } from "@measured/puck";

export type FlexProps = {
  direction: "row" | "column";
  justifyContent: "start" | "center" | "end" | "space-between" | "space-around";
  gap: number;
  wrap: "wrap" | "nowrap";
  items: Slot;
  id?: string;
};

export const Flex: ComponentConfig<FlexProps> = {
  label: "Flex",
  fields: {
    direction: {
      type: "radio",
      label: "Direction",
      options: [
        { label: "Row", value: "row" },
        { label: "Column", value: "column" },
      ],
    },
    justifyContent: {
      type: "select",
      label: "Justify",
      options: [
        { label: "Start", value: "start" },
        { label: "Center", value: "center" },
        { label: "End", value: "end" },
        { label: "Space Between", value: "space-between" },
        { label: "Space Around", value: "space-around" },
      ],
    },
    gap: {
      type: "number",
      label: "Gap (px)",
      min: 0,
    },
    wrap: {
      type: "radio",
      label: "Wrap",
      options: [
        { label: "Wrap", value: "wrap" },
        { label: "No Wrap", value: "nowrap" },
      ],
    },
    items: {
      type: "slot",
    },
  },
  defaultProps: {
    direction: "row",
    justifyContent: "start",
    gap: 16,
    wrap: "wrap",
    items: [],
  },
  render: ({ direction, justifyContent, gap, wrap, items: Items }) => {
    return (
      <div style={{ padding: "16px" }}>
        <Items
          className="responsive-flex"
          style={{
            "--flex-direction": direction,
            "--flex-justify": justifyContent,
            "--flex-gap": `${gap}px`,
            "--flex-wrap": wrap,
          } as React.CSSProperties}
        />
      </div>
    );
  },
};
