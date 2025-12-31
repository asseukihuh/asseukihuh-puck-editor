import { ComponentConfig } from "@measured/puck";

export type ButtonProps = {
  label: string;
  href: string;
  variant: "primary" | "secondary";
  id?: string;
};

export const Button: ComponentConfig<ButtonProps> = {
  label: "Button",
  fields: {
    label: {
      type: "text",
      label: "Label",
    },
    href: {
      type: "text",
      label: "Link",
    },
    variant: {
      type: "radio",
      label: "Style",
      options: [
        { label: "Primary", value: "primary" },
        { label: "Secondary", value: "secondary" },
      ],
    },
  },
  defaultProps: {
    label: "Click me",
    href: "#",
    variant: "primary",
  },
  render: ({ label, href, variant, puck }) => {
    const isPrimary = variant === "primary";

    return (
      <div style={{ padding: "16px", maxWidth: "100%" }}>
        <button
          onClick={() => {
            if (!puck?.isEditing) {
              window.location.href = href;
            }
          }}
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            border: "none",
            borderRadius: "4px",
            cursor: puck?.isEditing ? "not-allowed" : "pointer",
            backgroundColor: isPrimary ? "#0070f3" : "transparent",
            color: isPrimary ? "white" : "#0070f3",
            border: isPrimary ? "none" : "2px solid #0070f3",
            fontWeight: "600",
            maxWidth: "100%",
            wordWrap: "break-word",
          }}
          disabled={puck?.isEditing}
        >
          {label}
        </button>
      </div>
    );
  },
};
