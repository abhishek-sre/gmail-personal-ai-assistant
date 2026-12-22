
const API_URL = import.meta.env.VITE_API_URL;

export async function getEmailSendHistory() {
  const response = await fetch(
    `${API_URL}/email-drafts/send-history`,
    {
      credentials: "include",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch email send history");
  }

  return response.json();
}
