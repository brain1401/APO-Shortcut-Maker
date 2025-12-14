import { invoke } from "@tauri-apps/api/core";

export async function checkAPOConfigFile() {
  const result = await invoke<boolean>("check_apo_config");
  return result;
}

export type PresetFileMetadata = {
  fileName: string;
  filePath: string;
};

export async function findPresets(path: string) {
  console.log("Finding presets in path:", path);
  const result = await invoke<PresetFileMetadata[]>("find_presets", { path });
  return result;
}
