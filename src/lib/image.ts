// 물품 사진 주소. 사진은 public/images/<물품명>.jpg에 있다(서버는 사진 주소를 주지 않는다).
// 이름에 #·?·% 등이 있어도 경로가 깨지지 않도록 인코딩한다.
export function getItemImageUrl(name: string) {
  // BASE_URL은 배포 기준 경로이며 항상 "/"로 끝난다
  return `${import.meta.env.BASE_URL}images/${encodeURIComponent(name)}.jpg`;
}

// 물품 아이콘 주소. 물품 사진에서 배경·작업대를 지운 작은 그림이 public/item-icons/<물품명>.png에 있다.
// 배경을 깔끔하게 지우지 못한 물품은 사진에서 물품 부분만 동그랗게 자른 그림이다.
// 새로 추가된 물품처럼 그림이 없으면 불러오지 못하므로 쓰는 쪽에서 감춘다.
export function getItemIconUrl(name: string) {
  return `${import.meta.env.BASE_URL}item-icons/${encodeURIComponent(name)}.png`;
}

// 기초 재료(시세) 그림 주소. 배경을 지운 그림이 public/materials/<재료명>.png에 있다.
// 그림이 없는 재료도 있어, 불러오지 못하면 쓰는 쪽에서 감춘다.
export function getMaterialImageUrl(name: string) {
  return `${import.meta.env.BASE_URL}materials/${encodeURIComponent(name)}.png`;
}
