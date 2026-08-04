/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#FAF9F6",
        ink: "#1F2430",
        primary: "#4C6FFF",
        secondary: "#2FBF8F",
        attention: "#F5A623",
        card: "#F4F5F7",
        muted: "#6B7280",
        "primary-soft": "#E8ECFF",
        "secondary-soft": "#DFF5EC",
        "cat-3": "#7B97C7",
        "cat-3-soft": "#E7ECF6",
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      borderRadius: {
        xl2: "20px",
        xl3: "28px",
      },
      boxShadow: {
        soft: "0 8px 24px -12px rgba(31, 36, 48, 0.12)",
        softer: "0 4px 16px -8px rgba(31, 36, 48, 0.08)",
      },
      fontFeatureSettings: {
        tabular: '"tnum"',
      },
    },
  },
  plugins: [],
};
