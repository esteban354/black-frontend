import { Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import OperationsPage from "./pages/OperationsPage";
import IntelligencePage from "./pages/IntelligencePage";
import IncidentsPage from "./pages/IncidentsPage";
import NodesPage from "./pages/NodesPage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<OperationsPage />} />
        <Route path="/operations" element={<OperationsPage />} />
        <Route path="/intelligence" element={<IntelligencePage />} />
        <Route path="/incidents" element={<IncidentsPage />} />
        <Route path="/nodes" element={<NodesPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
