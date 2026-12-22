"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "motion/react";
import { Toaster } from "react-hot-toast";
import ThemeProvider from "./ThemeProvider";
import InitialLoader from "@/components/layout/InitialLoader";
import { CartConflictProvider } from "@/hooks/useCart";
import AiGroceryAssistant from "@/components/chat/AiGroceryAssistant";

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        gcTime: 5 * 60_000,
        refetchOnWindowFocus: false,
        retry: (failureCount, error) => {
          const status = error?.status;
          if (status && status >= 400 && status < 500) return false;
          return failureCount < 1;
        },
      },
      mutations: {
        retry: false,
      },
    },
  });
}

export default function AppProviders({ children }) {
  const [queryClient] = useState(() => makeQueryClient());

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <QueryClientProvider client={queryClient}>
          <CartConflictProvider>
            <InitialLoader />
            {children}
            <AiGroceryAssistant />
          </CartConflictProvider>
          <Toaster
            position="top-right"
            gutter={10}
            toastOptions={{
              duration: 3800,
              style: {
                background: "var(--surface)",
                color: "var(--foreground)",
                border: "1px solid var(--border)",
                borderRadius: "1rem",
                padding: "12px 16px",
                fontSize: "0.875rem",
                fontWeight: 500,
                boxShadow: "var(--shadow-lift)",
              },
              success: {
                iconTheme: {
                  primary: "var(--success)",
                  secondary: "var(--surface)",
                },
              },
              error: {
                iconTheme: {
                  primary: "var(--danger)",
                  secondary: "var(--surface)",
                },
              },
            }}
          />
        </QueryClientProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
