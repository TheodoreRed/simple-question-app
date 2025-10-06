import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  cssVariables: true, // enables the CSS variables engine
  colorSchemes: {
    light: {
      palette: {
        mode: "light",
        primary: { main: "#1976d2" },
        secondary: { main: "#9c27b0" },
        background: { default: "#fafafa", paper: "#ffffff" },
        text: { primary: "#000000", secondary: "#555555" },
      },
    },
    dark: {
      palette: {
        mode: "dark",
        primary: { main: "#90caf9" },
        secondary: { main: "#ce93d8" },
        background: { default: "#121212", paper: "#1e1e1e" },
        text: { primary: "#ffffff", secondary: "#aaaaaa" },
      },
    },
  },
});
