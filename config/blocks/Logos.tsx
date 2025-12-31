import { ComponentConfig } from "@measured/puck";

export type LogosProps = {
  logos: Array<{
    src: string;
    alt: string;
  }>;
  gap?: number;
  id?: string;
};

export const Logos: ComponentConfig<LogosProps> = {
  label: "Logos",
  fields: {
    logos: {
      type: "array",
      label: "Logos",
      arrayFields: {
        src: { type: "text", label: "Image URL" },
        alt: { type: "text", label: "Alt text" },
      },
      getItemSummary: (item) => item.alt || "Logo",
    },
    gap: {
      type: "number",
      label: "Gap (px)",
      min: 0,
    },
  },
  defaultProps: {
    logos: [
      { src: "https://via.placeholder.com/150x50?text=Logo+1", alt: "Logo 1" },
      { src: "https://via.placeholder.com/150x50?text=Logo+2", alt: "Logo 2" },
    ],
    gap: 24,
  },
  render: ({ logos, gap }) => {
    return (
      <div style={{ padding: "32px 16px", textAlign: "center", width: "100%", overflow: "hidden" }}>
        <div style={{ display: "flex", gap: `${gap}px`, justifyContent: "center", flexWrap: "wrap", alignItems: "center", maxWidth: "100%" }}>
          {logos?.map((logo, i) => (
            <div key={i} style={{ maxWidth: "150px", flex: "0 1 auto" }}>
              <img src={logo.src} alt={logo.alt} style={{ maxHeight: "60px", width: "100%", height: "auto", objectFit: "contain" }} />
            </div>
          ))}
        </div>
      </div>
    );
  },
};
