export const theme = {
    colors: {
        bg: "#0b0c10",
        card: "#141622",
        muted: "#9aa0a6",
        line: "rgba(255,255,255,0.08)",
        ok: "#2ecc71",
        warn: "#f1c40f",
        danger: "#e74c3c",
        accent: "#7c5cff",
    },
} as const;

export type AppTheme = typeof theme;
