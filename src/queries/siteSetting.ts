import { fetchSiteSetting, updateSiteSetting } from "@/apis/siteSetting";
import { isSiteTheme } from "@/domain/siteTheme";
import { readJSON, STORAGE_KEY, writeJSON } from "@/lib/storage";
import { siteSettingKeys } from "@/queries/keys";
import { SiteSetting } from "@/types/siteSetting";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

const savedTheme = () => {
  const saved = readJSON(STORAGE_KEY.THEME);
  return isSiteTheme(saved) ? saved : undefined;
};

// 저장된 설정 자체(관리자 화면). 배경과 관리자 화면이 같은 요청을 함께 쓴다.
// 쉬던 서버가 깨어나는 데 오래 걸릴 수 있어, 받은 테마를 이 기기에 적어 두고 다음 방문의 첫 화면에 쓴다.
// 꾸미기일 뿐이라 실패해도 오류 화면을 띄우지 않는다. 관리자가 바꾸면 이 탭으로 돌아올 때(창 포커스) 반영된다.
export const useSiteSettingQuery = () =>
  useQuery({
    queryKey: siteSettingKeys.all,
    queryFn: async () => {
      const setting = await fetchSiteSetting();
      if (isSiteTheme(setting.theme)) {
        writeJSON(STORAGE_KEY.THEME, setting.theme);
      }
      return setting;
    },
    refetchOnWindowFocus: true,
    throwOnError: false,
  });

// 지금 보여 줄 테마. 서버가 답하기 전이나 실패하면 지난번에 본 테마를 쓰고, 그것도 없으면 undefined(기본 테마)다
export const useSiteTheme = () => {
  const [saved] = useState(savedTheme);
  const { data } = useSiteSettingQuery();
  return data && isSiteTheme(data.theme) ? data.theme : saved;
};

export const useUpdateSiteSettingMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    meta: { event: "update_site_theme" },
    mutationFn: (body: SiteSetting) => updateSiteSetting(body),
    // 응답이 저장된 설정이라 다시 받지 않고 바로 바꾼다
    onSuccess: (setting) => {
      writeJSON(STORAGE_KEY.THEME, setting.theme);
      queryClient.setQueryData(siteSettingKeys.all, setting);
    },
  });
};
