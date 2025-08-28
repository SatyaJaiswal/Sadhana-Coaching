// src/theme/theme.ts
import { createTheme, ThemeOptions } from "@mui/material/styles";

// Custom palette interface
declare module "@mui/material/styles" {
  interface Palette {
    custom: {
      background: string;
      primary: string;
      lightGray: string;
      darkGray: string;
    };
  }

  interface PaletteOptions {
    custom?: {
      background?: string;
      primary?: string;
      lightGray?: string;
      darkGray?: string;
    };
  }
}

// Global theme colors
export const colors = {
  background: "#EFEFEF",
  primary: "#E9A940",
  text: "#333333",
  white: "#FFFFFF",
  lightGray: "#F8F8F8",
  darkGray: "#666666",
  secondary: "#2c3e50",
  success: "#27ae60",
  warning: "#f39c12",
  error: "#e74c3c",
};

// Create MUI theme
const themeOptions: ThemeOptions = {
  palette: {
    mode: "light",
    primary: {
      main: colors.primary,
      light: "#f2bd6b",
      dark: "#d89639",
      contrastText: colors.white,
    },
    secondary: {
      main: colors.secondary,
      light: "#34495e",
      dark: "#1a252f",
      contrastText: colors.white,
    },
    background: {
      default: colors.background,
      paper: colors.white,
    },
    text: {
      primary: colors.text,
      secondary: colors.darkGray,
    },
    custom: {
      background: colors.background,
      primary: colors.primary,
      lightGray: colors.lightGray,
      darkGray: colors.darkGray,
    },
  },
  typography: {
    fontFamily: '"Roboto", "Arial", sans-serif',
    h1: {
      fontSize: "3.5rem",
      fontWeight: 700,
      lineHeight: 1.2,
      color: colors.text,
      "@media (max-width: 600px)": {
        fontSize: "2.5rem",
      },
    },
    h2: {
      fontSize: "3rem",
      fontWeight: 800,
      lineHeight: 1.2,
      color: colors.primary,
      "@media (max-width: 600px)": {
        fontSize: "2rem",
      },
    },
    h3: {
      fontSize: "2.5rem",
      fontWeight: 600,
      color: colors.text,
      "@media (max-width: 600px)": {
        fontSize: "1.8rem",
      },
    },
    h4: {
      fontSize: "2rem",
      fontWeight: 600,
      color: colors.text,
      "@media (max-width: 600px)": {
        fontSize: "1.5rem",
      },
    },
    h5: {
      fontSize: "1.5rem",
      fontWeight: 600,
      color: colors.text,
      "@media (max-width: 600px)": {
        fontSize: "1.2rem",
      },
    },
    h6: {
      fontSize: "1.25rem",
      fontWeight: 600,
      color: colors.text,
      "@media (max-width: 600px)": {
        fontSize: "1rem",
      },
    },
    body1: {
      fontSize: "1.1rem",
      lineHeight: 1.6,
      color: colors.text,
      "@media (max-width: 600px)": {
        fontSize: "0.95rem",
      },
    },
    body2: {
      fontSize: "1rem",
      lineHeight: 1.6,
      color: colors.darkGray,
      "@media (max-width: 600px)": {
        fontSize: "0.85rem",
      },
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: 10,
          padding: { xs: "8px 16px", md: "12px 24px" },
          fontSize: { xs: "0.9rem", md: "1.1rem" },
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
          },
        },
        contained: {
          backgroundColor: colors.primary,
          color: colors.white,
          boxShadow: `0 4px 15px ${colors.primary}40`,
          "&:hover": {
            backgroundColor: "#d89639",
            boxShadow: `0 6px 20px ${colors.primary}60`,
          },
        },
        outlined: {
          borderColor: colors.primary,
          color: colors.primary,
          borderWidth: 2,
          "&:hover": {
            borderWidth: 2,
            backgroundColor: `${colors.primary}10`,
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: colors.white,
          color: colors.text,
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          borderBottom: `3px solid ${colors.primary}`,
          borderRadius: 0, // AppBar का border radius हटाया
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          maxWidth: "1200px !important",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          borderRadius: 15,
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          marginTop: "8px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
          border: `1px solid ${colors.primary}30`,
          borderRadius: 10, // Menu का border radius बनाए रखा
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          padding: { xs: "10px 16px", md: "12px 20px" },
          fontSize: { xs: "0.9rem", md: "1rem" },
          "&:hover": {
            backgroundColor: colors.lightGray,
            color: colors.primary,
          },
        },
      },
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
};

export const theme = createTheme(themeOptions);

// Utility functions for consistent styling
export const getHoverStyle = () => ({
  "&:hover": {
    transform: "translateY(-2px)",
    transition: "all 0.3s ease",
  },
});

export const getCardStyle = () => ({
  backgroundColor: colors.white,
  borderRadius: 3,
  boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
  padding: 3,
  border: `1px solid ${colors.primary}20`,
});

export const getButtonStyle = (
  variant: "primary" | "secondary" = "primary",
) => ({
  backgroundColor: variant === "primary" ? colors.primary : "transparent",
  color: variant === "primary" ? colors.white : colors.primary,
  border: variant === "secondary" ? `2px solid ${colors.primary}` : "none",
  padding: { xs: "8px 16px", md: "12px 24px" },
  borderRadius: 2,
  fontWeight: 600,
  fontSize: { xs: "0.9rem", md: "1.1rem" },
  textTransform: "none" as const,
  boxShadow: variant === "primary" ? `0 4px 15px ${colors.primary}40` : "none",
  "&:hover": {
    backgroundColor: variant === "primary" ? "#d89639" : `${colors.primary}10`,
    transform: "translateY(-2px)",
    boxShadow:
      variant === "primary" ? `0 6px 20px ${colors.primary}60` : "none",
  },
});

export default theme;