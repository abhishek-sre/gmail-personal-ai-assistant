
const API_URL = import.meta.env.VITE_API_URL;

export async function getDashboardAnalytics() {
  const response = await fetch(
    `${API_URL}/dashboard-analytics`,
    {
      credentials: "include",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Failed to fetch dashboard analytics"
    );
  }

  return result.data;
}

export async function getRecentActivity() {
  const response = await fetch(
    `${API_URL}/dashboard-activity`,
    {
      credentials: "include",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Failed to fetch recent activity"
    );
  }

  return result.data;
}

export async function getEmailCategoryBreakdown() {
  const response = await fetch(
    `${API_URL}/dashboard-analytics/categories`,
    {
      credentials: "include",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Failed to fetch email categories"
    );
  }

  return result.data;
}

export async function getEmailPriorityBreakdown() {
  const response = await fetch(
    `${API_URL}/dashboard-analytics/priorities`,
    {
      credentials: "include",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Failed to fetch email priorities"
    );
  }

  return result.data;
}

export async function getEmailActivityByDate() {
  const response = await fetch(
    `${API_URL}/dashboard-analytics/activity-by-date`,
    {
      credentials: "include",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Failed to fetch email activity"
    );
  }

  return result.data;
}
