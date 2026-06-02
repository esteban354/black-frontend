import { createBrowserRouter } from "react-router";
import { Layout } from "./components/layout/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Infrastructure } from "./pages/Infrastructure";
import { IncidentDetails } from "./pages/IncidentDetails";
import { AIAgents } from "./pages/AIAgents";
import { ApprovalCenter } from "./pages/ApprovalCenter";
import { Postmortems } from "./pages/Postmortems";
import { Analytics } from "./pages/Analytics";
import { Notifications } from "./pages/Notifications";
import { Settings } from "./pages/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "infrastructure", Component: Infrastructure },
      { path: "incidents", Component: IncidentDetails },
      { path: "ai-agents", Component: AIAgents },
      { path: "approvals", Component: ApprovalCenter },
      { path: "postmortems", Component: Postmortems },
      { path: "analytics", Component: Analytics },
      { path: "notifications", Component: Notifications },
      { path: "settings", Component: Settings },
    ],
  },
]);
