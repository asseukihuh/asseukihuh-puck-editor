import { ComponentConfig, Slot } from "@measured/puck";

export type TemplateProps = {
  items: Slot;
  id?: string;
};

export const Template: ComponentConfig<TemplateProps> = {
  label: "Template",
  fields: {
    items: {
      type: "slot",
    },
  },
  defaultProps: {
    items: [],
  },
  render: ({ items: Items }) => {
    return (
      <div style={{ padding: "16px", backgroundColor: "#f5f5f5", borderRadius: "8px", maxWidth: "100%", overflow: "hidden" }}>
        <Items />
      </div>
    );
  },
};
