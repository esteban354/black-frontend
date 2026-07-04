import { Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import OperationsPage from "./pages/OperationsPage";
import IntelligencePage from "./pages/IntelligencePage";
import IncidentsPage from "./pages/IncidentsPage";
import NodesPage from "./pages/NodesPage";
import AlertsPage from "./pages/AlertsPage";
import MetricsPage from "./pages/MetricsPage";
import AgentsPage from "./pages/AgentsPage";
import SettingsPage from "./pages/SettingsPage";
import AuditLogPage from "./pages/AuditLogPage";
import LoginPage from "./pages/LoginPage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<OperationsPage />} />
        <Route path="/operations" element={<OperationsPage />} />
        <Route path="/intelligence" element={<IntelligencePage />} />
        <Route path="/incidents" element={<IncidentsPage />} />
        <Route path="/nodes" element={<NodesPage />} />
        <Route path="/alerts" element={<AlertsPage />} />
        <Route path="/metrics" element={<MetricsPage />} />
        <Route path="/agents" element={<AgentsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/audit-log" element={<AuditLogPage />} />
      </Route>
      <Route path="/login" element={<LoginPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
