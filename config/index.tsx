import { Button } from "./blocks/Button";
import { Text } from "./blocks/Text";
import { Heading } from "./blocks/Heading";
import { Space } from "./blocks/Space";
import { Card } from "./blocks/Card";
import { Grid } from "./blocks/Grid";
import { Flex } from "./blocks/Flex";
import { Hero } from "./blocks/Hero";
import { Logos } from "./blocks/Logos";
import { Stats } from "./blocks/Stats";
import { RichText } from "./blocks/RichText";
import { Template } from "./blocks/Template";
import Root from "./root";
import { UserConfig } from "./types";
import { initialData } from "./initial-data";

export const config: UserConfig = {
  root: Root,
  categories: {
    layout: {
      components: ["Space", "Grid", "Flex"],
    },
    typography: {
      components: ["Heading", "Text", "RichText"],
    },
    interactive: {
      title: "Actions",
      components: ["Button"],
    },
    other: {
      title: "Other",
      components: ["Card", "Hero", "Logos", "Stats", "Template"],
    },
  },
  components: {
    Button,
    Text,
    Heading,
    Space,
    Card,
    Grid,
    Flex,
    Hero,
    Logos,
    Stats,
    RichText,
    Template,
  },
};

export default config;
