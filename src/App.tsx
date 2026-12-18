import { Route, Routes, useSearchParams } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell.tsx";
import { Studio } from "./components/studio/Studio.tsx";
import { studioById } from "./data/studios.ts";
import { AuthPage } from "./pages/AuthPage.tsx";
import { DashboardPage } from "./pages/DashboardPage.tsx";
import { LandingPage } from "./pages/LandingPage.tsx";
import { LibraryPage } from "./pages/LibraryPage.tsx";
import { NotFoundPage } from "./pages/NotFoundPage.tsx";
import { SettingsPage } from "./pages/SettingsPage.tsx";
import { TemplatesPage } from "./pages/TemplatesPage.tsx";
import type { ToolId } from "./types.ts";

function StudioRoute({ id }: { id: ToolId }) {
  const [params] = useSearchParams();
  const template = params.get("template") ?? "";
  return <Studio key={`${id}:${template}`} config={studioById(id)} initialTemplateId={template} />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/signup" element={<AuthPage mode="signup" />} />
      <Route path="/app" element={<AppShell />}>
        <Route index element={<DashboardPage />} />
        <Route path="text-to-video" element={<StudioRoute id="text-to-video" />} />
        <Route path="text-to-image" element={<StudioRoute id="text-to-image" />} />
        <Route path="templates" element={<TemplatesPage />} />
        <Route path="library" element={<LibraryPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
