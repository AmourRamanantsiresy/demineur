import { useInitDb } from "@/hooks/use-init-db";
import { useMusic } from "@/hooks/use-music";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import "../global.css";

export default function RootLayout() {
  useMusic();
  useInitDb();

  return (
    <QueryClientProvider client={new QueryClient()}>
      <Stack />
    </QueryClientProvider>
  );
}
