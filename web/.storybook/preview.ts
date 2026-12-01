import type { Preview } from "@storybook/react-vite";
import "./preview.css";

// Tryb przełączany jak w aplikacjach: bez atrybutu działa motyw systemu, data-theme go wymusza.
const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Motyw",
      toolbar: {
        title: "Motyw",
        icon: "paintbrush",
        dynamicTitle: true,
        items: [
          { value: "glass", title: "Glass (Apple)" },
          { value: "t3d", title: "T3D (trener)" },
        ],
      },
    },
    mode: {
      description: "Tryb kolorów",
      toolbar: {
        title: "Tryb",
        icon: "circlehollow",
        dynamicTitle: true,
        items: [
          { value: "system", title: "Systemowy" },
          { value: "light", title: "Jasny" },
          { value: "dark", title: "Ciemny" },
        ],
      },
    },
  },
  initialGlobals: { theme: "glass", mode: "system" },
  decorators: [
    (Story, context) => {
      const mode = context.globals.mode as string;
      const root = document.documentElement;
      const theme = context.globals.theme as string;
      // Bazowym motywem w CSS jest glass; pozostałe włącza atrybut (zawężone bloki w dist/css/<motyw>.scoped.css).
      if (theme && theme !== "glass") root.setAttribute("data-ds-theme", theme);
      else root.removeAttribute("data-ds-theme");
      if (mode === "light" || mode === "dark") root.setAttribute("data-theme", mode);
      else root.removeAttribute("data-theme");
      return Story();
    },
  ],
  parameters: { layout: "centered" },
};

export default preview;
