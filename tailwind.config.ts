import type { Config } from "tailwindcss";

const config: Config = {
    content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
    theme: {
        extend: {
            colors: {
                brand: {
                    primary: "#4F46E5",   // Color 1
                    secondary: "#0D9488", // Color 2
                    dark: "#0F172A",      // Color 3 (Neutral Dark)
                    light: "#F8FAFC",     // Neutral Light
                },
            },
        },
    },
    plugins: [],
};
export default config;