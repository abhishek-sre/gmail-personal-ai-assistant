
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export default function Settings() {
  const [account, setAccount] = useState(null);
  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchConnectionStatus() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/auth/google/status`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to fetch Gmail status");
      }

      setConnected(result.connected);
      setAccount(result.account);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function connectGmail() {
    try {
      setActionLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/auth/google`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const result = await response.json();

      if (!response.ok || !result.authUrl) {
        throw new Error(result.message || "Unable to start Google connection");
      }

      window.location.href = result.authUrl;
    } catch (error) {
      setError(error.message);
      setActionLoading(false);
    }
  }

  async function disconnectGmail() {
    const confirmed = window.confirm(
      "Are you sure you want to disconnect your Gmail account?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/auth/google/disconnect`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to disconnect Gmail");
      }

      setConnected(false);
      setAccount(null);
    } catch (error) {
      setError(error.message);
    } finally {
      setActionLoading(false);
    }
  }

  useEffect(() => {
    fetchConnectionStatus();

    const params = new URLSearchParams(window.location.search);

    if (params.get("gmail") === "connected") {
      window.history.replaceState(
        {},
        "",
        window.location.pathname
      );
    }
  }, []);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">
          Settings
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage your AI Assistant integrations.
        </p>
      </div>

      <div className="max-w-2xl rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Gmail Integration
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Connect your Gmail account to use AI email features.
            </p>
          </div>

          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              connected
                ? "bg-green-100 text-green-700"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {loading
              ? "Checking..."
              : connected
                ? "Connected"
                : "Not Connected"}
          </span>
        </div>

        <div className="my-6 border-t border-gray-100" />

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {connected && account && (
          <div className="mb-5 rounded-lg bg-gray-50 p-4">
            <p className="text-xs text-gray-500">
              Connected Gmail Account
            </p>

            <p className="mt-1 font-medium text-gray-900">
              {account.email}
            </p>
          </div>
        )}

        {!connected && (
          <p className="mb-5 text-sm text-gray-600">
            Connect your Google account to allow the assistant to
            read and send emails according to the permissions you grant.
          </p>
        )}

        <div className="flex flex-wrap gap-3">
          {!connected ? (
            <button
              onClick={connectGmail}
              disabled={loading || actionLoading}
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {actionLoading ? "Connecting..." : "Connect Gmail"}
            </button>
          ) : (
            <button
              onClick={disconnectGmail}
              disabled={actionLoading}
              className="rounded-lg border border-red-200 px-5 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
            >
              {actionLoading ? "Disconnecting..." : "Disconnect Gmail"}
            </button>
          )}

          <button
            onClick={fetchConnectionStatus}
            disabled={loading || actionLoading}
            className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            Refresh Status
          </button>
        </div>
      </div>
    </div>
  );
}
