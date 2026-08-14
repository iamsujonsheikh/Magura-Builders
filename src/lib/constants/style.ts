export const colors = {
    primary: {
        light: "#1E6C3D",
        base: "#083E26",
        dark: "#052A19",
    },
    secondary: {
        light: "#E1BE68",
        base: "#C69935",
        dark: "#8C5C11",
    },
    neutral: {
        light: "#F4F3F0",
        base: "#A9A69C",
        dark: "#403D37",
    },
    background: "#FFFFFF",
    foreground: "#052A19",
} as const;

export const typography = {
    fontHeading: "var(--font-heading, 'Poppins', sans-serif)",
    fontBody: "var(--font-body, 'Inter', sans-serif)",
} as const;

export const radius = {
    sm: "0.375rem",
    md: "0.625rem",
    lg: "1rem",
    full: "9999px",
} as const;

export const shadow = {
    sm: "0 1px 2px rgba(8,62,38,0.06)",
    md: "0 4px 12px rgba(8,62,38,0.10)",
    lg: "0 12px 32px rgba(8,62,38,0.14)",
} as const;

export const glassCard = {
    base: "rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm",
    hover: "transition-colors hover:bg-white/10",
} as const;

const styleTokens = {
    colors,
    typography,
    radius,
    shadow,
    glassCard,
};

export default styleTokens;