
const API_URL = import.meta.env.VITE_API_URL;

export async function getAIInsights() {
  const response = await fetch(`${API_URL}/ai-insights`, {
    credentials: "include",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Failed to fetch AI insights"
    );
  }

  return result.data;
}
