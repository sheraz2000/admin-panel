import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type AdminThemeId =
  | "ocean"
  | "emerald"
  | "sunset"
  | "rose"
  | "indigo"
  | "black";

export type AdminThemeOption = {
  id: AdminThemeId;
  label: string;
  description: string;
  preview: [string, string, string];
};

const storageKey = "doc-admin-panel-theme";

export const adminThemeOptions: readonly AdminThemeOption[] = [
  {
    id: "ocean",
    label: "Ocean",
    description: "Cool blue tones with crisp dashboard contrast.",
    preview: ["#58b6ff", "#1b6ec2", "#0d346e"],
  },
  {
    id: "emerald",
    label: "Emerald",
    description: "Fresh green surfaces with a clean admin feel.",
    preview: ["#4cd4a2", "#169b6b", "#0e6247"],
  },
  {
    id: "sunset",
    label: "Sunset",
    description: "Warm amber accents with softer neutrals.",
    preview: ["#ffba69", "#ea7f1b", "#8a4308"],
  },
  {
    id: "rose",
    label: "Rose",
    description: "Strong pink-red accents for a bold panel look.",
    preview: ["#ff91b6", "#d9487b", "#7f1f45"],
  },
  {
    id: "indigo",
    label: "Indigo",
    description: "Deep indigo highlights with sharper depth.",
    preview: ["#8f93ff", "#5a53eb", "#2f2a8a"],
  },
  {
    id: "black",
    label: "Black",
    description: "Dark black theme with minimal contrast.",
    preview: ["#ffffff", "#1a1a1a", "#2d2d2d"],
  },
] as const;

type AdminThemeContextValue = {
  currentThemeId: AdminThemeId;
  currentTheme: AdminThemeOption;
  themes: readonly AdminThemeOption[];
  setTheme: (themeId: AdminThemeId) => void;
};

const AdminThemeContext = createContext<AdminThemeContextValue | null>(null);

function isThemeId(value: string | null): value is AdminThemeId {
  return adminThemeOptions.some((theme) => theme.id === value);
}

function getDefaultThemeId(): AdminThemeId {
  if (typeof window === "undefined") {
    return "ocean";
  }

  const savedThemeId = window.localStorage.getItem(storageKey);

  return isThemeId(savedThemeId) ? savedThemeId : "ocean";
}

export function AdminThemeProvider({ children }: { children: ReactNode }) {
  const [currentThemeId, setCurrentThemeId] =
    useState<AdminThemeId>(getDefaultThemeId);

  useEffect(() => {
    document.documentElement.dataset.adminTheme = currentThemeId;
    document.documentElement.style.colorScheme = "light";
    window.localStorage.setItem(storageKey, currentThemeId);
  }, [currentThemeId]);

  useEffect(
    () => () => {
      delete document.documentElement.dataset.adminTheme;
      document.documentElement.style.removeProperty("color-scheme");
    },
    [],
  );

  const currentTheme =
    adminThemeOptions.find((theme) => theme.id === currentThemeId) ??
    adminThemeOptions[0];

  const value = useMemo(
    () => ({
      currentThemeId,
      currentTheme,
      themes: adminThemeOptions,
      setTheme: setCurrentThemeId,
    }),
    [currentTheme, currentThemeId],
  );

  return (
    <AdminThemeContext.Provider value={value}>
      {children}
    </AdminThemeContext.Provider>
  );
}

export function useAdminTheme() {
  const context = useContext(AdminThemeContext);

  if (!context) {
    throw new Error("useAdminTheme must be used inside AdminThemeProvider.");
  }

  return context;
}
