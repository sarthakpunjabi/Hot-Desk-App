export type DesignTokens = {
  colors: Record<string, string | Record<string, string>>;
  typography: {
    fontFamily: Record<string, string>;
    fontSize: Record<string, string>;
    fontWeight: Record<string, number | string>;
    lineHeight: Record<string, string | number>;
    letterSpacing: Record<string, string>;
  };
  radii: Record<string, string>;
  spacing: Record<string, string>;
  shadows: Record<string, string>;
  layout: {
    container: {
      padding: Record<string, string>;
      screens: Record<string, string>;
    };
  };
};

export type PartialDesignTokens = Partial<DesignTokens>;
