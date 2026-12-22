
const API_URL = import.meta.env.VITE_API_URL;

export async function getEmailClassifications() {
  const response = await fetch(
    `${API_URL}/email-classification`,
    {
      credentials: "include",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch email classifications");
  }

  return response.json();
}

export async function classifyLatestEmails() {
  const response = await fetch(
    `${API_URL}/email-classification/latest`,
    {
      method: "POST",
      credentials: "include",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to classify emails");
  }

  return response.json();
}

export async function getLatestEmails() {
  const response = await fetch(
    `${API_URL}/gmail/latest`,
    {
      credentials: "include",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch latest emails");
  }

  return response.json();
}
