use tauri::Runtime;

use crate::{error::MyAppError, utils::fs::is_file_exists};

#[tauri::command]
pub async fn check_apo_config<R: Runtime>(
    _: tauri::AppHandle<R>,
    _: tauri::Window<R>,
) -> Result<bool, MyAppError> {
    let config_condidates = [
        r"C:\Program Files\EqualizerAPO\config\config.txt",
        r"C:\Program Files (x86)\EqualizerAPO\config\config.txt",
    ];

    let check_result = config_condidates
        .into_iter()
        .map(|path| is_file_exists(path).map_err(MyAppError::from))
        .collect::<Result<Vec<bool>, MyAppError>>()?;

    let final_result = check_result.into_iter().any(|exist| exist);

    Ok(final_result)
}
