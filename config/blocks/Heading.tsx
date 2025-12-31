import { ComponentConfig } from "@measured/puck";

export type HeadingProps = {
  text?: string;
  align: "left" | "center" | "right";
  size: "xs" | "s" | "m" | "l" | "xl" | "xxl" | "xxxl";
  level?: "1" | "2" | "3" | "4" | "5" | "6";
  layout?: { padding?: string };
  id?: string;
};

const sizeMap = {
  xs: "12px",
  s: "16px",
  m: "24px",
  l: "32px",
  xl: "40px",
  xxl: "48px",
  xxxl: "64px",
};

export const Heading: ComponentConfig<HeadingProps> = {
  label: "Heading",
  fields: {
    text: {
      type: "textarea",
      label: "Text",
    },
    size: {
      type: "select",
      label: "Size",
      options: [
        { label: "XS", value: "xs" },
        { label: "S", value: "s" },
        { label: "M", value: "m" },
        { label: "L", value: "l" },
        { label: "XL", value: "xl" },
        { label: "XXL", value: "xxl" },
        { label: "XXXL", value: "xxxl" },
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
    level: {
      type: "select",
      label: "HTML Level",
      options: [
        { label: "H1", value: "1" },
        { label: "H2", value: "2" },
        { label: "H3", value: "3" },
        { label: "H4", value: "4" },
        { label: "H5", value: "5" },
        { label: "H6", value: "6" },
      ],
    },
  },
  defaultProps: {
    text: "Heading",
    align: "left",
    size: "m",
    level: "2",
    layout: { padding: "8px" },
  },
  render: ({ text, align, size, level, layout }) => {
    const Tag = `h${level || "2"}` as keyof JSX.IntrinsicElements;

    return (
      <div style={{ padding: layout?.padding, maxWidth: "100%", overflow: "hidden" }}>
        {typeof Tag === "string" ? (
          <Tag style={{ 
            textAlign: align, 
            fontSize: `min(${sizeMap[size]}, 10vw)`, 
            margin: 0,
            wordWrap: "break-word",
            overflowWrap: "break-word",
          }}>
            {text}
          </Tag>
        ) : null}
      </div>
    );
  },
};
