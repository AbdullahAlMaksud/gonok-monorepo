import { FONT_SIZES, FONT_SPACING } from "./font";

export const baseTheme = {
  gap: (v: number) => v * 4,
  typography: {
    fontFamily: {
      bold: "July-Bold",
      medium: "July-Regular",
      regular: "July-Regular",
      // Mapped fonts
      light: "July-Regular",
      extraBold: "July-Bold",
      semibold: "July-Bold",
      thin: "July-Regular",
      italic: "July-Italic",
      boldItalic: "July-Bold-Italic",
    },
  },
  // Shorthand for fonts
  fonts: {
    regular: "July-Regular",
    medium: "July-Regular",
    bold: "July-Bold",
    italic: "July-Italic",
  },
  fontSizes: FONT_SIZES,
  spacing: FONT_SPACING,
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
  radius: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },
  shadows: {
    xs: {
      shadowColor: "#0000001A",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.25,
      shadowRadius: 1.0,
      elevation: 1,
    },
    sm: {
      shadowColor: "#0000001A",
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.25,
      shadowRadius: 4.59,
      elevation: 2,
    },
    md: {
      shadowColor: "#0000001A",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 6,
      elevation: 4,
    },
    lg: {
      shadowColor: "#0000001A",
      shadowOffset: { width: 0, height: 5 },
      shadowOpacity: 0.25,
      shadowRadius: 8,
      elevation: 6,
    },
  },
};
