
const API_URL = import.meta.env.VITE_API_URL;

export async function generateEmailSummary(email) {
  const response = await fetch(`${API_URL}/email-summary`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      sender: email.sender,
      subject: email.subject,
      body: email.body || email.snippet || "",
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Failed to generate email summary"
    );
  }

  return result.data;
}
