import { ComponentConfig } from "@measured/puck";

export type SpaceProps = {
  size: string;
  direction: "vertical" | "horizontal";
  id?: string;
};

export const Space: ComponentConfig<SpaceProps> = {
  label: "Space",
  fields: {
    size: {
      type: "text",
      label: "Size (px or CSS value)",
    },
    direction: {
      type: "radio",
      label: "Direction",
      options: [
        { label: "Vertical", value: "vertical" },
        { label: "Horizontal", value: "horizontal" },
      ],
    },
  },
  defaultProps: {
    size: "24px",
    direction: "vertical",
  },
  render: ({ size, direction }) => {
    const isVertical = direction === "vertical";

    return (
      <div
        style={{
          height: isVertical ? size : undefined,
          width: isVertical ? undefined : size,
        }}
      />
    );
  },
};
