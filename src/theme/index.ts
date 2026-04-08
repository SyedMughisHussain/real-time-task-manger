import { createTheme } from "@mui/material/styles";

declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    inverted: true;
  }
}

const theme = createTheme({
  palette: {
    primary: {
      main: "#2563EB",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#0F1B2D",
      contrastText: "#ffffff",
    },
    success: {
      main: "#22C55E",
      contrastText: "#ffffff",
    },
    background: {
      default: "#F8FAFC",
      paper: "#ffffff",
    },
    text: {
      primary: "#0F1B2D",
      secondary: "#64748B",
    },
  },

  typography: {
    fontFamily: '"Inter", sans-serif',

    h1: { fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700 },
    h2: { fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700 },
    h3: { fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 600 },
    h4: { fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 600 },
    h5: { fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 600 },
    h6: { fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 600 },

    body1: { fontFamily: '"Inter", sans-serif', fontSize: "1rem" },
    body2: { fontFamily: '"Inter", sans-serif', fontSize: "0.875rem" },
  },

  shape: {
    borderRadius: 8,
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: 8,
          boxShadow: "none",
          "&:hover": { boxShadow: "none" },
        },
      },
      variants: [
        {
          props: { variant: "inverted" },
          style: {
            backgroundColor: "#0F1B2D",
            color: "#ffffff",
            "&:hover": { backgroundColor: "#1a2d45" },
          },
        },
      ],
      defaultProps: { disableElevation: true },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          backgroundColor: "#ffffff",
        },
      },
    },

    MuiIconButton: {
      styleOverrides: {
        root: { borderRadius: 8 },
      },
    },
  },
});

export default theme;
