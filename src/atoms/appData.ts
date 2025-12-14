import { atom } from "jotai";
import { z } from "zod";

export const AppDataScheme = z.object({
  presetFolderPath: z.string().nullable(),
  theme: z.enum(["light", "dark"]),
});

export type AppData = z.infer<typeof AppDataScheme>;

export const DEFAULT_APP_DATA: AppData = {
  presetFolderPath: null,
  theme: "light",
};

export const appDataAtom = atom<AppData>(DEFAULT_APP_DATA);

export const isDarkThemeAtom = atom<boolean>(
  (get) => get(appDataAtom).theme === "dark",
);
export const presetFolderPathAtom = atom<string | null>(
  (get) => get(appDataAtom).presetFolderPath,
);

export const isPresetFolderPathSetAtom = atom<boolean>(
  (get) => get(appDataAtom).presetFolderPath !== null,
);

export const setAppDataAtom = atom(null, (_, set, newAppData: AppData) => {
  set(appDataAtom, newAppData);
});
