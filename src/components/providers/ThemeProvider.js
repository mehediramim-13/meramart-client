"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

// On the client the inline theme script is marked as a data block so React does not
// warn about rendering a <script>; the server-rendered copy still runs before paint.
const scriptProps =
  typeof window === "undefined" ? undefined : { type: "application/json" };

export default function ThemeProvider({ children }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      scriptProps={scriptProps}
    >
      {children}
    </NextThemesProvider>
  );
}
