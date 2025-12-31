import { DefaultRootProps, RootConfig } from "@measured/puck";

export type RootProps = DefaultRootProps & {
  title?: string;
};

export const Root: RootConfig<{
  props: RootProps;
}> = {
  defaultProps: {
    title: "My Page",
  },
  render: ({ puck: { isEditing, renderDropZone: DropZone } }) => {
    return (
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <main style={{ flexGrow: 1 }}>
          <DropZone zone="default-zone" />
        </main>
      </div>
    );
  },
};

export default Root;
