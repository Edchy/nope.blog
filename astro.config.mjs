// @ts-check
import { defineConfig, fontProviders } from "astro/config";

// https://astro.build/config

export default defineConfig({
  fonts: [
    {
      provider: fontProviders.fontshare(),
      name: "Satoshi",
      cssVariable: "--font-sans",
      weights: [400, 500, 600, 700],
      styles: ["normal", "italic"],
      subsets: ["latin"],
      fallbacks: [
        "system-ui",
        "-apple-system",
        "BlinkMacSystemFont",
        "Segoe UI",
        "Roboto",
        "Helvetica Neue",
        "Arial",
        "sans-serif",
      ],
      display: "swap",
      optimizedFallbacks: true,
    },
    {
      provider: fontProviders.local(),
      name: "local",
      cssVariable: "--font-local",
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/DepartureMono-Regular.otf"],
            weight: "normal",
            style: "normal",
          },
        ],
      },
      weights: [400, 500, 600, 700],
      styles: ["normal", "italic"],
      subsets: ["latin"],
      fallbacks: [
        "system-ui",
        "-apple-system",
        "BlinkMacSystemFont",
        "Segoe UI",
        "Roboto",
        "Helvetica Neue",
        "Arial",
        "sans-serif",
      ],
      display: "swap",
      optimizedFallbacks: true,
    },
    {
      provider: fontProviders.fontshare(),
      name: "Tanker",
      cssVariable: "--font-serif",
      weights: [400, 500, 600, 700],
      styles: ["normal", "italic"],
      subsets: ["latin"],
      fallbacks: [
        "ui-serif",
        "Georgia",
        "Cambria",
        "Times New Roman",
        "Times",
        "serif",
      ],
      display: "swap",
      optimizedFallbacks: true,
    },
  ],
});
