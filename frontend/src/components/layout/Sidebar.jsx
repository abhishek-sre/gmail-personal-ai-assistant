
import {
  LayoutDashboard,
  Inbox,
  FileEdit,
  ShieldCheck,
  Settings,
  History
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/" },
  { label: "Inbox", icon: Inbox, path: "/inbox" },
  { label: "AI Drafts", icon: FileEdit, path: "/drafts" },
  { label: "Approvals",icon: ShieldCheck,path: "/approvals"},
  { label: "History", icon: ShieldCheck, path: "/send-history" },
  {
  label: "Approval History",
  icon: History,
  path: "/approval-history",
  },
  { label: "Settings", icon: Settings, path: "/settings" },
  
];

export default function Sidebar() {
  return (
    <aside className="min-h-screen w-64 shrink-0 border-r bg-white p-5">
      <h2 className="mb-9 text-xl font-bold">Personal AI</h2>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                  isActive
                    ? "bg-gray-100 font-semibold text-gray-900"
                    : "text-gray-600 hover:bg-gray-100"
                }`
              }
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
