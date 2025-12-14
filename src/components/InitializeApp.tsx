import { checkAPOConfigFile, findPresets } from "@/utils/tauri-commands";
import { useEffect } from "react";
import appIcon from "@/assets/icons/app_icon.svg";
import { useSetAtom } from "jotai";
import {
  isErrorAtom,
  isLoadedAtom,
  presetFileMetadatasAtom,
} from "@/atoms/appState";
import { getAppData, saveAppData } from "@/utils/appData";
import { appDataAtom, DEFAULT_APP_DATA } from "@/atoms/appData";

export function InitializeApp() {
  const setIsLoaded = useSetAtom(isLoadedAtom);
  const setIsError = useSetAtom(isErrorAtom);
  const setAppData = useSetAtom(appDataAtom);
  const setPresetFileMetadatas = useSetAtom(presetFileMetadatasAtom);

  // 앱 데이터 로드 및 상태 동기화 (Hydration)
  const hydrateAppData = async () => {
    const appData = await getAppData();

    if (!appData) {
      // 데이터 부재 시 기본값 저장 및 반환
      await saveAppData(DEFAULT_APP_DATA);
      setAppData(DEFAULT_APP_DATA);
      return DEFAULT_APP_DATA;
    }

    setAppData(appData);
    return appData;
  };

  useEffect(() => {
    const bootstrapApp = async () => {
      // UX 고려하여 최소 1.5초 대기
      const minTime = new Promise((resolve) => setTimeout(resolve, 1500));

      // 앱 초기화 핵심 작업 수행
      const task = async () => {
        try {
          // 1. APO 설정 파일 존재 여부 확인
          // 2. 앱 데이터 로드 (Hydration)
          // 위 두 작업을 병렬로 처리하여 시간 단축
          const [isAPOConfigExists, appData] = await Promise.all([
            checkAPOConfigFile(),
            hydrateAppData(),
          ]);

          console.log(isAPOConfigExists);

          // 필수 설정 파일 부재 시 에러 처리
          if (!isAPOConfigExists) {
            setIsError({
              isError: true,
              message: "Equalizer APO 컨피그 파일이 존재하지 않습니다.",
            });
            return;
          }

          // 테스트용: 프리셋 폴더 경로 하드코딩
          appData.presetFolderPath = `E:\\EQ presets`;

          // 프리셋 폴더 경로 설정 시 프리셋 목록 로드
          if (appData.presetFolderPath) {
            console.log("프리셋 조건 충족, 프리셋 로드 시작");
            const presets = await findPresets(appData.presetFolderPath);
            setPresetFileMetadatas(
              presets.map((p) => ({
                fileName: p.fileName,
                filePath: p.filePath,
              })),
            );
          }
        } catch (error) {
          console.log("이니셜라이즈 하는 과정에서 오류 발생:", error);

          setIsError({
            isError: true,
            message: "이니셜라이즈 하는 과정에서 오류가 발생했습니다.",
          });
        }
      };

      // 최소 대기 시간과 초기화 작업 완료를 모두 기다림
      await Promise.all([minTime, task()]);

      setIsLoaded(true);
    };

    bootstrapApp();
  }, []);

  return (
    <div className="bg-accent flex h-full w-full flex-col items-center justify-center space-y-8">
      <img
        className="h-40 w-40 animate-pulse font-bold"
        src={appIcon}
        alt="App Icon"
      />
    </div>
  );
}
