import * as React from "react";

type ToasterProps = {
  theme?: "light" | "dark" | "system";
};

export function Toaster({ theme = "dark" }: ToasterProps) {
  // Placeholder minimal Toaster until the real 'sonner' package is wired.
  // Keeps the layout type-safe and avoids runtime errors if not used yet.
  void theme;
  return null;
}

