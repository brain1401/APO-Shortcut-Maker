import { createFileRoute } from "@tanstack/react-router";
import { invoke } from "@tauri-apps/api/core";
import { useState } from "react";
import reactLogo from "../assets/react.svg";
import tauriLogo from "../assets/tauri.svg";
import viteLogo from "../assets/vite.svg";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

const ICON_CLASSES = "h-15 w-15";

function RouteComponent() {
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");

  async function greet() {
    // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
    setGreetMsg(await invoke("greet", { name }));
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center space-y-8 p-5">
      <h1 className="text-center text-6xl font-bold">
        Welcome to Tauri + React
      </h1>
      <p>
        Tauri + React + Typescript + TailwindCSS + Jotai + Jotai Tanstack Query
        + Shadcn/ui
      </p>

      <div className="flex gap-5">
        <a href="https://vite.dev" target="_blank" rel="noreferrer">
          <img src={viteLogo} className={ICON_CLASSES} alt="Vite logo" />
        </a>
        <a href="https://tauri.app" target="_blank" rel="noreferrer">
          <img src={tauriLogo} className={ICON_CLASSES} alt="Tauri logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noreferrer">
          <img src={reactLogo} className={ICON_CLASSES} alt="React logo" />
        </a>
      </div>
      <p className="font-bold">
        Click on the Tauri, Vite, and React logos to learn more.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          greet();
        }}
      >
        <div className="flex gap-x-2">
          <Input
            className="border border-black"
            onChange={(e) => setName(e.currentTarget.value)}
            placeholder="Enter a name..."
          />
          <Button type="submit">Greet</Button>
        </div>
      </form>
      <p className="h-[1em] text-2xl">{greetMsg}</p>
    </div>
  );
}
