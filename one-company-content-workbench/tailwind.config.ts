import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        linen: "#FAF7F1",
        oat: "#F8F4ED",
        paper: "#FFFDF8",
        cream: "#F4EBDD",
        ink: "#2F342E",
        muted: "#75786F",
        moss: "#6F8A6A",
        forest: "#4F6F54",
        sage: "#DDE8D9",
        honey: "#D8AD61",
        line: "rgba(80, 74, 60, 0.10)",
        "archive-line": "rgba(96, 84, 66, 0.13)",
      },
      boxShadow: {
        soft: "0 18px 48px rgba(80, 74, 60, 0.08)",
        lift: "0 22px 58px rgba(80, 74, 60, 0.12)",
        paper: "0 16px 38px rgba(80, 74, 60, 0.075)",
        archive: "0 22px 56px rgba(88, 75, 55, 0.105)",
        sidebar: "10px 0 38px rgba(88, 75, 55, 0.052)",
      },
      borderRadius: {
        card: "24px",
        soft: "18px",
      },
      fontFamily: {
        sans: [
          "PingFang SC",
          "Hiragino Sans GB",
          "Microsoft YaHei",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
} satisfies Config;
