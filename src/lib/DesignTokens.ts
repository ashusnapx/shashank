/**
 * Design Tokens for Premium Portfolio
 * Standardizing spacing, borders, shadows, and colors.
 */

export const DesignTokens = {
  spacing: {
    xs: "0.5rem", // 8px
    sm: "1rem", // 16px
    md: "1.5rem", // 24px
    lg: "2rem", // 32px
    xl: "3rem", // 48px
    "2xl": "4rem", // 64px
    "3xl": "6rem", // 96px
  },
  radius: {
    none: "0",
    sm: "0.5rem", // 8px
    md: "0.75rem", // 12px
    lg: "1rem", // 16px
    xl: "1.25rem", // 20px
    "2xl": "1.5rem", // 24px - Target style
    full: "9999px",
  },
  shadows: {
    soft: "0 4px 16px rgba(0, 0, 0, 0.4)",
    medium: "0 8px 32px rgba(0, 0, 0, 0.5)",
    premium: "0 12px 48px rgba(0, 0, 0, 0.6)",
    glow: "0 0 20px rgba(0, 255, 159, 0.15)",
  },
  glass: {
    background: "rgba(21, 27, 35, 0.7)",
    border: "rgba(255, 255, 255, 0.08)",
    blur: "12px",
  },
  colors: {
    primary: "#0a0e14",
    secondary: "#151b23",
    accent: "#00ff9f",
    blue: "#58a6ff",
    muted: "#8b949e",
    white: "#e6edf3",
  },
};
