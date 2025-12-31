import { UserData } from "./types";

export const initialData: Record<string, UserData> = {
  "/": {
    content: [
      {
        type: "Hero",
        props: {
          title: "Créez des Sites Web Magnifiques",
          description: "Un éditeur visuel puissant pour construire vos pages sans coder. Glissez, déposez et créez en quelques minutes.",
          align: "center",
          padding: "128px 16px",
          buttons: [
            { label: "Commencer Gratuitement", href: "/edit", variant: "primary" },
            { label: "Voir la Demo", href: "#features", variant: "secondary" },
          ],
          id: "hero-1",
        },
      },
      {
        type: "Space",
        props: {
          size: "80px",
          direction: "vertical",
          id: "space-1",
        },
      },
      {
        type: "Logos",
        props: {
          logos: [
            { src: "https://via.placeholder.com/150x50/0070f3/ffffff?text=React", alt: "React" },
            { src: "https://via.placeholder.com/150x50/000000/ffffff?text=Next.js", alt: "Next.js" },
            { src: "https://via.placeholder.com/150x50/3178c6/ffffff?text=TypeScript", alt: "TypeScript" },
            { src: "https://via.placeholder.com/150x50/ff6b6b/ffffff?text=Puck", alt: "Puck" },
          ],
          gap: 32,
          id: "logos-1",
        },
      },
      {
        type: "Space",
        props: {
          size: "100px",
          direction: "vertical",
          id: "space-2",
        },
      },
      {
        type: "Heading",
        props: {
          text: "Fonctionnalités Puissantes",
          size: "xxl",
          align: "center",
          level: "2",
          layout: { padding: "24px" },
          id: "heading-1",
        },
      },
      {
        type: "Text",
        props: {
          text: "Tout ce dont vous avez besoin pour créer des sites web professionnels rapidement",
          align: "center",
          size: "m",
          color: "muted",
          layout: { padding: "8px 16px 48px" },
          id: "text-1",
        },
      },
      {
        type: "Grid",
        props: {
          numColumns: 3,
          gap: 32,
          items: [
            {
              type: "Card",
              props: {
                title: "Éditeur Visuel",
                description: "Interface drag & drop intuitive. Construisez vos pages en temps réel sans écrire une ligne de code.",
                icon: "✨",
                mode: "card",
                id: "card-1",
              },
            },
            {
              type: "Card",
              props: {
                title: "Composants React",
                description: "Basé sur React. Utilisez vos propres composants et personnalisez tout selon vos besoins.",
                icon: "⚛️",
                mode: "card",
                id: "card-2",
              },
            },
            {
              type: "Card",
              props: {
                title: "100% Responsive",
                description: "Design adaptatif automatique. Vos pages s'affichent parfaitement sur mobile, tablette et desktop.",
                icon: "📱",
                mode: "card",
                id: "card-3",
              },
            },
            {
              type: "Card",
              props: {
                title: "Open Source",
                description: "Licence MIT gratuite. Code source ouvert et communauté active pour vous aider.",
                icon: "🔓",
                mode: "card",
                id: "card-4",
              },
            },
            {
              type: "Card",
              props: {
                title: "TypeScript",
                description: "Type safety complète. Profitez de l'autocomplétion et détectez les erreurs avant la production.",
                icon: "🛡️",
                mode: "card",
                id: "card-5",
              },
            },
            {
              type: "Card",
              props: {
                title: "Ultra Rapide",
                description: "Performance optimale. Powered by Next.js 16 et les dernières technologies web.",
                icon: "⚡",
                mode: "card",
                id: "card-6",
              },
            },
          ],
          id: "grid-1",
        },
      },
      {
        type: "Space",
        props: {
          size: "100px",
          direction: "vertical",
          id: "space-3",
        },
      },
      {
        type: "Stats",
        props: {
          stats: [
            { value: "12", label: "Composants" },
            { value: "100%", label: "Open Source" },
            { value: "0€", label: "Gratuit" },
            { value: "∞", label: "Possibilités" },
          ],
          columns: 4,
          gap: 48,
          id: "stats-1",
        },
      },
      {
        type: "Space",
        props: {
          size: "100px",
          direction: "vertical",
          id: "space-4",
        },
      },
      {
        type: "Template",
        props: {
          items: [
            {
              type: "Heading",
              props: {
                text: "Prêt à Commencer ?",
                size: "xl",
                align: "center",
                level: "2",
                layout: { padding: "24px 16px 16px" },
                id: "heading-cta",
              },
            },
            {
              type: "Text",
              props: {
                text: "Rejoignez des milliers de créateurs qui utilisent notre plateforme pour construire leurs sites web.",
                align: "center",
                size: "m",
                color: "muted",
                layout: { padding: "0 16px 32px" },
                id: "text-cta",
              },
            },
            {
              type: "Flex",
              props: {
                direction: "row",
                justifyContent: "center",
                gap: 16,
                wrap: "wrap",
                items: [
                  {
                    type: "Button",
                    props: {
                      label: "Créer Maintenant",
                      href: "/edit",
                      variant: "primary",
                      id: "button-cta-1",
                    },
                  },
                  {
                    type: "Button",
                    props: {
                      label: "Voir la Documentation",
                      href: "https://puckeditor.com/docs",
                      variant: "secondary",
                      id: "button-cta-2",
                    },
                  },
                ],
                id: "flex-cta",
              },
            },
          ],
          id: "template-cta",
        },
      },
      {
        type: "Space",
        props: {
          size: "80px",
          direction: "vertical",
          id: "space-5",
        },
      },
    ],
    root: {
      title: "Puck - Éditeur Visuel",
    },
  },
};
