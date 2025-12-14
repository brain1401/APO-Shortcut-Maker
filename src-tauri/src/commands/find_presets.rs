use serde::{Deserialize, Serialize};
use tauri::Runtime;

use crate::{error::MyAppError, utils::fs::list_all_files};

#[derive(Serialize, Deserialize, Debug)]
#[serde(rename_all = "camelCase")]
pub struct LoadPresetsResponse {
    file_name: String,
    file_path: String,
}

impl LoadPresetsResponse {
    // &str 대신 String으로 받아서 소유권을 가져옴 (Move)
    pub fn new(file_name: String, file_path: String) -> Self {
        LoadPresetsResponse {
            file_name, // 소유권 이동
            file_path, // 소유권 이동
        }
    }
}

#[tauri::command]
pub async fn find_presets<R: Runtime>(
    _: tauri::AppHandle<R>,
    _: tauri::Window<R>,
    path: &str,
) -> Result<Vec<LoadPresetsResponse>, MyAppError> {
    println!("러스트에서 path {path:#?}받음. ");
    // ?를 사용해서 에러나면 즉시 에러 처리
    let files = list_all_files(path)?
        /*
        // 이터러블 생성 과정에서 소유권을 빌릴 이유가 없으니
        // list_all_files 함수의 결과의 소유권을 빼앗는 iter함수로 이터러블 생성.
         */
        .into_iter()
        // 이 map은 흔히 아는 Iterator.map임. 배열, 벡터 등의 원소 하나하나를 1대1로 매핑해서 새로운 배열(벡터)을 생성하는 그것.
        .map(|file_path| {
            // PathBuf에서 파일 이름 추출
            let name = file_path
                .file_name()
                // Option::map임 Option 하나를 변환함
                .map(|n| n.to_string_lossy().into_owned())
                .unwrap_or_else(|| "Unknown".to_string());

            // PathBuf를 String으로 변환
            let path_string = file_path.to_string_lossy().into_owned();

            LoadPresetsResponse::new(name, path_string)
        })
        .collect::<Vec<LoadPresetsResponse>>();

    println!("{files:#?}");

    Ok(files)
}
