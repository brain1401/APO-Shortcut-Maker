import { PresetFileMetadata } from "@/utils/tauri-commands";
import { atom } from "jotai";

export type ErrorState = {
  isError: boolean;
  message: string | null;
};

export const isLoadedAtom = atom<boolean>(false);
export const isErrorAtom = atom<ErrorState>({
  isError: false,
  message: null,
});

export const presetFileMetadatasAtom = atom<PresetFileMetadata[]>([]);
