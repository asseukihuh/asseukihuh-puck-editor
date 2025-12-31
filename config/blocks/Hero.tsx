import { ComponentConfig } from "@measured/puck";

export type HeroProps = {
  title: string;
  description: string;
  image?: string;
  align: "left" | "center";
  buttons?: Array<{
    label: string;
    href: string;
    variant: "primary" | "secondary";
  }>;
  padding?: string;
  id?: string;
};

export const Hero: ComponentConfig<HeroProps> = {
  label: "Hero",
  fields: {
    title: { type: "text", label: "Title" },
    description: { type: "textarea", label: "Description" },
    image: { type: "text", label: "Image URL" },
    align: {
      type: "radio",
      label: "Alignment",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
      ],
    },
    padding: {
      type: "text",
      label: "Padding",
    },
    buttons: {
      type: "array",
      label: "Buttons",
      arrayFields: {
        label: { type: "text" },
        href: { type: "text" },
        variant: {
          type: "radio",
          options: [
            { label: "Primary", value: "primary" },
            { label: "Secondary", value: "secondary" },
          ],
        },
      },
    },
  },
  defaultProps: {
    title: "Welcome to Puck",
    description: "Build amazing pages with our visual editor",
    align: "center",
    padding: "128px 16px",
    buttons: [
      { label: "Get Started", href: "#", variant: "primary" },
      { label: "Learn More", href: "#", variant: "secondary" },
    ],
  },
  render: ({ title, description, image, align, buttons, padding }) => {
    return (
      <div style={{ padding, textAlign: align }}>
        {image && (
          <div style={{ marginBottom: "32px" }}>
            <img
              src={image}
              alt="Hero"
              style={{ maxWidth: "100%", height: "auto", maxHeight: "400px" }}
            />
          </div>
        )}
        <h1 className="hero-title" style={{ fontSize: "48px", margin: "0 0 16px 0" }}>{title}</h1>
        <p className="hero-description" style={{ fontSize: "18px", color: "#666", margin: "0 0 32px 0" }}>
          {description}
        </p>
        <div 
          className="hero-buttons"
          style={{ "--hero-align": align === "center" ? "center" : "flex-start" } as React.CSSProperties}
        >
          {buttons?.map((btn, i) => (
            <a
              key={i}
              href={btn.href}
              style={{
                padding: "12px 24px",
                backgroundColor: btn.variant === "primary" ? "#0070f3" : "transparent",
                color: btn.variant === "primary" ? "white" : "#0070f3",
                border: btn.variant === "primary" ? "none" : "2px solid #0070f3",
                borderRadius: "4px",
                textDecoration: "none",
                fontWeight: "600",
                display: "block",
              }}
            >
              {btn.label}
            </a>
          ))}
        </div>
      </div>
    );
  },
};
