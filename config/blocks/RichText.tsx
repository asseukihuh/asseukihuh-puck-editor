import { ComponentConfig } from "@measured/puck";

export type RichTextProps = {
  richtext?: string;
  layout?: { padding?: string };
  id?: string;
};

export const RichText: ComponentConfig<RichTextProps> = {
  label: "Rich Text",
  fields: {
    richtext: {
      type: "textarea",
      label: "Content (HTML)",
    },
  },
  defaultProps: {
    richtext: "<h2>Rich Text Content</h2><p>You can use HTML here</p>",
    layout: { padding: "16px" },
  },
  render: ({ richtext, layout }) => {
    return (
      <div style={{ padding: layout?.padding, maxWidth: "100%", overflow: "hidden" }}>
        <div
          dangerouslySetInnerHTML={{
            __html: richtext || "",
          }}
          style={{
            fontSize: "16px",
            lineHeight: "1.6",
            wordWrap: "break-word",
            overflowWrap: "break-word",
            maxWidth: "100%",
          }}
          className="rich-text-content"
        />
      </div>
    );
  },
};
