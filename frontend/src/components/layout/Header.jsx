
import { Search, Bell, UserCircle, LogOut } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const pageTitles = {
  "/": "Dashboard",
  "/inbox": "Inbox",
  "/drafts": "AI Drafts",
  "/approvals": "Approvals",
  "/settings": "Settings",
  "/send-history": "Send History",
  "/approval-history": "Approval History",
  "/stream-test": "Stream Test",
};

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const title = pageTitles[location.pathname] || "Personal AI";

  async function handleLogout() {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }

  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <h1 className="text-xl font-semibold text-gray-900">
        {title}
      </h1>

      <div className="flex items-center gap-5">
        <button className="text-gray-500 hover:text-gray-900">
          <Search size={20} />
        </button>

        <button className="text-gray-500 hover:text-gray-900">
          <Bell size={20} />
        </button>

        <div className="flex items-center gap-2">
          <UserCircle size={25} className="text-gray-600" />

          <span className="text-sm font-medium text-gray-700">
            {user?.name || "User"}
          </span>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={17} />
          Logout
        </button>
      </div>
    </header>
  );
}
