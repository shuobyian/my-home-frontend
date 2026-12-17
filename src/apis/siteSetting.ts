import { client } from "@/apis/client";
import { ENDPOINTS } from "@/apis/endpoints";
import { SiteSetting } from "@/types/siteSetting";

export async function fetchSiteSetting() {
  const { data } = await client.get<SiteSetting>(ENDPOINTS.SITE_SETTING);
  return data;
}

// 관리자만 바꿀 수 있다
export async function updateSiteSetting(body: SiteSetting) {
  const { data } = await client.put<SiteSetting>(ENDPOINTS.SITE_SETTING, body);
  return data;
}
