import { Config, Data } from "@measured/puck";
import { ButtonProps } from "./blocks/Button";
import { TextProps } from "./blocks/Text";
import { HeadingProps } from "./blocks/Heading";
import { SpaceProps } from "./blocks/Space";
import { CardProps } from "./blocks/Card";
import { GridProps } from "./blocks/Grid";
import { FlexProps } from "./blocks/Flex";
import { HeroProps } from "./blocks/Hero";
import { LogosProps } from "./blocks/Logos";
import { StatsProps } from "./blocks/Stats";
import { RichTextProps } from "./blocks/RichText";
import { TemplateProps } from "./blocks/Template";

import { RootProps } from "./root";

export type { RootProps } from "./root";

export type Components = {
  Button: ButtonProps;
  Text: TextProps;
  Heading: HeadingProps;
  Space: SpaceProps;
  Card: CardProps;
  Grid: GridProps;
  Flex: FlexProps;
  Hero: HeroProps;
  Logos: LogosProps;
  Stats: StatsProps;
  RichText: RichTextProps;
  Template: TemplateProps;
};

export type UserConfig = Config<{
  components: Components;
  root: RootProps;
}>;

export type UserData = Data<Components, RootProps>;
