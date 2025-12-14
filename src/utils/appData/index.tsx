import { AppData, AppDataScheme } from "@/atoms/appData";
import {
  readTextFile,
  writeTextFile,
  BaseDirectory,
  exists,
  mkdir,
} from "@tauri-apps/plugin-fs";

export const DEFAULT_SETTINGS_FILENAME = "settings.json";
const FS_OPTIONS = { baseDir: BaseDirectory.AppLocalData };

export async function saveAppData(appData: AppData): Promise<void> {
  const parseResult = AppDataScheme.safeParse(appData);
  if (!parseResult.success) {
    throw parseResult.error;
  }

  const FolderExists = await exists("", FS_OPTIONS);
  if (!FolderExists) {
    await mkdir("", FS_OPTIONS);
  }

  await writeTextFile(
    DEFAULT_SETTINGS_FILENAME,
    JSON.stringify(appData, null, 2),
    FS_OPTIONS,
  );
}

export async function getAppData(): Promise<AppData | null> {
  const fileExists = await exists(DEFAULT_SETTINGS_FILENAME, FS_OPTIONS);
  if (!fileExists) return null;

  const content = await readTextFile(DEFAULT_SETTINGS_FILENAME, FS_OPTIONS);
  const result = AppDataScheme.safeParse(JSON.parse(content));

  if (!result.success) {
    throw result.error;
  }

  return result.data;
}
