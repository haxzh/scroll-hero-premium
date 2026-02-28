import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#05070d",
        panel: "#0a0e18",
        accent: "#7df9ff",
        glow: "#a7ff83"
      },
      boxShadow: {
        halo: "0 0 120px rgba(125, 249, 255, 0.32)"
      },
      backgroundImage: {
        "mesh-night":
          "radial-gradient(circle at 18% 12%, rgba(53, 72, 114, 0.45), transparent 46%), radial-gradient(circle at 80% 28%, rgba(125, 249, 255, 0.15), transparent 42%), radial-gradient(circle at 52% 90%, rgba(167, 255, 131, 0.14), transparent 48%), linear-gradient(130deg, #03040a 0%, #090f1f 56%, #05070d 100%)"
      }
    }
  },
  plugins: []
};

export default config;
