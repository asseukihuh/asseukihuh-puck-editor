import { ComponentConfig } from "@measured/puck";

export type CardProps = {
  title: string;
  description: string;
  icon?: string;
  iconPosition: "top" | "left" | "right";
  mode: "flat" | "card";
  padding?: string;
  layout?: { padding?: string };
  id?: string;
};

export const Card: ComponentConfig<CardProps> = {
  label: "Card",
  fields: {
    title: { type: "text", label: "Title" },
    description: { type: "textarea", label: "Description" },
    icon: {
      type: "text",
      label: "Icon (emoji)",
    },
    iconPosition: {
      type: "radio",
      label: "Icon Position",
      options: [
        { label: "Top", value: "top" },
        { label: "Left", value: "left" },
        { label: "Right", value: "right" },
      ],
    },
    padding: {
      type: "text",
      label: "Content Padding",
    },
    mode: {
      type: "radio",
      label: "Style",
      options: [
        { label: "Flat", value: "flat" },
        { label: "Bordered", value: "card" },
      ],
    },
  },
  defaultProps: {
    title: "Card Title",
    description: "Card description",
    icon: "⭐",
    iconPosition: "top",
    padding: "24px",
    mode: "flat",
    layout: { padding: "16px" },
  },
  render: ({ title, description, icon, iconPosition, padding = "24px", mode, layout }) => {
    const isCard = mode === "card";
    const isHorizontal = iconPosition === "left" || iconPosition === "right";

    const iconElement = icon && (
      <div
        style={{
          fontSize: "48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minWidth: isHorizontal ? "80px" : "auto",
          marginBottom: iconPosition === "top" ? "16px" : "0",
          marginRight: iconPosition === "left" ? "20px" : "0",
          marginLeft: iconPosition === "right" ? "20px" : "0",
        }}
      >
        {icon}
      </div>
    );

    const contentElement = (
      <div style={{ flex: 1, minWidth: 0 }}>
        <h3
          style={{
            margin: "0 0 12px 0",
            fontSize: "18px",
            fontWeight: "600",
            wordWrap: "break-word",
          }}
        >
          {title}
        </h3>
        <p
          style={{
            margin: 0,
            color: "#666",
            lineHeight: "1.6",
            wordWrap: "break-word",
            fontSize: "15px",
          }}
        >
          {description}
        </p>
      </div>
    );

    return (
      <div
        style={{
          padding: layout?.padding,
          border: isCard ? "1px solid #e0e0e0" : "none",
          borderRadius: "12px",
          backgroundColor: isCard ? "#fafafa" : "transparent",
          maxWidth: "100%",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding,
            display: isHorizontal ? "flex" : "block",
            gap: isHorizontal ? "0" : "0",
            alignItems: isHorizontal ? "center" : "flex-start",
            flexDirection: iconPosition === "right" ? "row-reverse" : "row",
          }}
        >
          {iconElement}
          {contentElement}
        </div>
      </div>
    );
  },
};
