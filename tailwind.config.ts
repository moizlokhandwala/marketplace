import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary-mustard)",
          hover: "var(--primary-honey)",
        },
        accent: "var(--primary-sunset)",
        neutral: "var(--neutral-latte)",
        brand: {
          primary: "var(--primary-mustard)",
          honey: "var(--primary-honey)",
          sunset: "var(--primary-sunset)",
          neutral: "var(--neutral-latte)",
        },
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, var(--primary-mustard) 0%, var(--primary-honey) 50%, var(--primary-sunset) 100%)",
        "brand-gradient-soft": "linear-gradient(135deg, var(--neutral-latte) 0%, var(--primary-sunset) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
