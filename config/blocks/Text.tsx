import { ComponentConfig } from "@measured/puck";

export type TextProps = {
  text?: string;
  align: "left" | "center" | "right";
  size: "s" | "m";
  color: "default" | "muted";
  layout?: { padding?: string };
  id?: string;
};

export const Text: ComponentConfig<TextProps> = {
  label: "Text",
  fields: {
    text: {
      type: "textarea",
      label: "Text",
    },
    size: {
      type: "radio",
      label: "Size",
      options: [
        { label: "Small", value: "s" },
        { label: "Medium", value: "m" },
      ],
    },
    align: {
      type: "radio",
      label: "Alignment",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" },
      ],
    },
    color: {
      type: "radio",
      label: "Color",
      options: [
        { label: "Default", value: "default" },
        { label: "Muted", value: "muted" },
      ],
    },
  },
  defaultProps: {
    text: "Text",
    align: "left",
    size: "m",
    color: "default",
    layout: { padding: "16px" },
  },
  render: ({ text, align, size, color, layout }) => {
    const fontSize = size === "m" ? "16px" : "14px";
    const textColor = color === "muted" ? "#999" : "inherit";

    return (
      <div style={{ padding: layout?.padding, maxWidth: "100%", overflow: "hidden" }}>
        <p
          style={{
            fontSize,
            textAlign: align,
            color: textColor,
            margin: 0,
            lineHeight: "1.5",
            wordWrap: "break-word",
            overflowWrap: "break-word",
          }}
        >
          {text}
        </p>
      </div>
    );
  },
};
