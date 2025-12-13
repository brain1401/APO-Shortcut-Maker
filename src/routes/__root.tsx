import { createRootRoute, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { MainMenubar } from "@/components/MainMenubar";

const RootLayout = () => (
  <>
    <MainMenubar />

    <main className="flex-1">
      <Outlet />
    </main>

    <TanStackRouterDevtools />
    <ReactQueryDevtools initialIsOpen={false} />
  </>
);

export const Route = createRootRoute({ component: RootLayout });
