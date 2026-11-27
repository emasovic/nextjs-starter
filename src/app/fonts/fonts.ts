import localFont from "next/font/local";

const fraunces = localFont({
  src: "./fraunces.woff2",
  variable: "--font-fraunces",
  weight: "400 600",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Georgia", "serif"],
});

const inter = localFont({
  src: "./inter.woff2",
  variable: "--font-inter",
  weight: "400 700",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

export const fontVariableClasses = `${fraunces.variable} ${inter.variable}`;
