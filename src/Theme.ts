import Colors from "./styles/BaseColors";

export type ThemeConfig = {
  primaryColor?: string;
  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;
  iconColor?: string;
  // add more as needed
};
// Theme.ts
class Theme {
  private static instance: Theme;
  private config: ThemeConfig = {
    primaryColor: Colors.colors_brand_primary,
    backgroundColor: "#ffffff",
    textColor: "#000000",
    borderColor: "#cccccc",
    iconColor: "#333333",
  };

  private constructor() {}

  public static getInstance(): Theme {
    if (!Theme.instance) {
      Theme.instance = new Theme();
    }
    return Theme.instance;
  }

  public setTheme(newConfig: Partial<ThemeConfig>) {
    this.config = { ...this.config, ...newConfig };
  }

  public getTheme(): ThemeConfig {
    return this.config;
  }

  public getColor<K extends keyof ThemeConfig>(key: K): ThemeConfig[K] {
    return this.config[key];
  }
}

// Export singleton instance
export const ModalKeyboardTheme = Theme.getInstance();
