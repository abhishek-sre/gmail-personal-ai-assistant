
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";

import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";

import Dashboard from "./pages/Dashboard";
import Inbox from "./pages/Inbox";
import StreamTest from "./components/StreamTest";
import Drafts from "./pages/Drafts";
import SentHistory from "./pages/SendHistory";
import Approvals from "./pages/Approvals";
import ApprovalHistory from "./pages/ApprovalHistory";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";

function Placeholder({ title }) {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="mt-2 text-sm text-gray-500">
        This section is coming soon.
      </p>
    </div>
  );
}

function AppLayout() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="min-w-0 flex-1">
        <Header />

        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/inbox" element={<Inbox />} />
            <Route path="/drafts" element={<Drafts />} />
            <Route path="/approvals" element={<Approvals />} />
            <Route path="/stream-test" element={<StreamTest />} />
            <Route path="/send-history" element={<SentHistory />} />
            <Route
              path="/settings"
              element={<Placeholder title="Settings" />}
            />
            <Route
              path="/approval-history"
              element={<ApprovalHistory />}
            />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
