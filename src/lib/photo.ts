// 긴 쪽 최대 픽셀. 게임 화면의 닉네임 글자를 읽기에 넉넉하다
const MAX_SIDE = 1600;

// 사진 파일을 서버에 보낼 data URL(JPEG)로 바꾼다. 휴대폰 사진·스크린샷은 크므로
// 긴 쪽을 MAX_SIDE로 줄여 서버 한도(2MB) 안에 들게 한다. 이미지가 아니면 거부(reject)한다.
export async function toPhotoDataUrl(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("canvas를 쓸 수 없습니다.");
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", 0.85);
}
