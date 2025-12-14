import { createRootRoute, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { AppMenubar } from "@/components/AppMenubar";
import { InitializeApp } from "@/components/InitializeApp";
import { useAtomValue } from "jotai";
import { isErrorAtom, isLoadedAtom } from "@/atoms/appState";
import { DevTools } from "jotai-devtools";
import css from "jotai-devtools/styles.css?inline";

const JotaiDevTools = () => {
  return process.env.NODE_ENV !== "production" ? (
    <>
      <style>{css}</style>
      <DevTools />
    </>
  ) : null;
};

const Content = () => {
  const isLoaded = useAtomValue(isLoadedAtom);
  const { isError, message: errorMessage } = useAtomValue(isErrorAtom);

  if (isError) {
    return (
      <main className="flex-1">
        <div className="flex h-full w-full flex-col items-center justify-center">
          <p className="text-3xl text-red-600">
            앱을 실행하는 중 오류가 발생했습니다.
          </p>
          {errorMessage && <p>{errorMessage}</p>}
        </div>
      </main>
    );
  }

  if (isLoaded) {
    return (
      <>
        <AppMenubar />

        <main className="flex-1">
          <Outlet />
        </main>
      </>
    );
  }

  return (
    <main className="flex-1">
      <InitializeApp />
    </main>
  );
};

const RootLayout = () => {
  return (
    <>
      <Content />
      <TanStackRouterDevtools />
      <ReactQueryDevtools initialIsOpen={false} />
      <JotaiDevTools />
    </>
  );
};

export const Route = createRootRoute({ component: RootLayout });
