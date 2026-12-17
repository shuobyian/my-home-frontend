import { AppLayout } from "@/app/AppLayout";
import {
  ActivityLogPage,
  CatalogCheckPage,
  ManageHomePage,
  BasicMaterialManagePage,
  MemberManagePage,
  ProductManagePage,
  ThemeManagePage,
} from "@/app/managePages";
import { RequireAdmin } from "@/app/RequireAdmin";
import { RequireVerified } from "@/app/RequireVerified";
import { ROUTES } from "@/app/routes";
import { AuthPage } from "@/pages/AuthPage";
import { CalculationPage } from "@/pages/CalculationPage";
import { ExperiencePage } from "@/pages/ExperiencePage";
import { FreePage } from "@/pages/FreePage";
import { FreeResultPage } from "@/pages/FreeResultPage";
import { HomePage } from "@/pages/HomePage";
import { InventoryPage } from "@/pages/InventoryPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ProfilePage } from "@/pages/ProfilePage";
import { RecipeTreePage } from "@/pages/RecipeTreePage";
import { ReportDetailPage } from "@/pages/ReportDetailPage";
import { ReportFormPage } from "@/pages/ReportFormPage";
import { ReportListPage } from "@/pages/ReportListPage";
import { WalnutPage } from "@/pages/WalnutPage";
import { Navigate, Route, Routes } from "react-router";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.WALNUT} element={<WalnutPage />} />
        <Route path={ROUTES.EXPERIENCE} element={<ExperiencePage />} />
        <Route path={ROUTES.FREE} element={<FreePage />} />
        <Route path={ROUTES.RECIPE_TREE} element={<RecipeTreePage />} />
        <Route path={ROUTES.FREE_RESULT} element={<FreeResultPage />} />
        <Route
          path={ROUTES.CALCULATION}
          element={<CalculationPage scope='home' />}
        />
        <Route
          path={ROUTES.FREE_CALCULATION}
          element={<CalculationPage scope='free' />}
        />
        <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
        <Route element={<RequireVerified />}>
          <Route path={ROUTES.INVENTORY} element={<InventoryPage />} />
          <Route path={ROUTES.REPORT} element={<ReportListPage />} />
          <Route path={ROUTES.REPORT_NEW} element={<ReportFormPage />} />
          <Route path={ROUTES.REPORT_DETAIL} element={<ReportDetailPage />} />
          <Route path={ROUTES.REPORT_EDIT} element={<ReportFormPage />} />
        </Route>
        <Route path={ROUTES.LOGIN} element={<AuthPage mode='login' />} />
        <Route path={ROUTES.SIGNUP} element={<AuthPage mode='signup' />} />
        <Route element={<RequireAdmin />}>
          <Route path={ROUTES.MANAGE} element={<ManageHomePage />} />
          <Route path={ROUTES.MANAGE_PRODUCT} element={<ProductManagePage />} />
          <Route
            path={ROUTES.MANAGE_BASIC_MATERIAL}
            element={<BasicMaterialManagePage />}
          />
          <Route
            path={ROUTES.LEGACY_MANAGE_BASIC_MATERIAL}
            element={<Navigate to={ROUTES.MANAGE_BASIC_MATERIAL} replace />}
          />
          <Route path={ROUTES.MANAGE_CHECK} element={<CatalogCheckPage />} />
          <Route path={ROUTES.MANAGE_LOG} element={<ActivityLogPage />} />
          <Route path={ROUTES.MANAGE_MEMBER} element={<MemberManagePage />} />
          <Route path={ROUTES.MANAGE_THEME} element={<ThemeManagePage />} />
        </Route>
        <Route path='*' element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
