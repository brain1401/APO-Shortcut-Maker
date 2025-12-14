use serde::Serialize;

#[derive(serde::Serialize)]
#[serde(tag = "kind", content = "message")]
#[serde(rename_all = "camelCase")]
enum ErrorKind {
    Io(String),
    Utf8(String),
}

#[derive(Debug, thiserror::Error)]
pub enum MyAppError {
    #[error(transparent)]
    Io(#[from] std::io::Error),

    #[error("{0} 을 문자열로 변환하는 데 에러가  발생했습니다.")]
    Utf8(#[from] std::str::Utf8Error),
}

impl Serialize for MyAppError {
    fn serialize<S>(&self, serializer: S) -> Result<S::Ok, S::Error>
    where
        S: serde::Serializer,
    {
        let error_message = self.to_string();
        let error_kind = match self {
            Self::Io(_) => ErrorKind::Io(error_message),
            Self::Utf8(_) => ErrorKind::Utf8(error_message),
        };

        error_kind.serialize(serializer)
    }
}
