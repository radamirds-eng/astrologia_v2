import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17211f",
        line: "#dde4df",
        panel: "#f7faf8",
        sage: "#6c8a7a",
        berry: "#8f3f61",
        gold: "#b7792c"
      }
    }
  },
  plugins: []
};

export default config;
