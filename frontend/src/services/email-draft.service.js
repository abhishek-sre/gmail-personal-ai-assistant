
const API_URL = import.meta.env.VITE_API_URL;

export async function getEmailDrafts() {
  const response = await fetch(`${API_URL}/email-drafts`, {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch email drafts");
  }

  return response.json();
}

export async function generateEmailDraft(emailId) {
  const response = await fetch(`${API_URL}/email-drafts`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ emailId }),
  });

  if (!response.ok) {
    throw new Error("Failed to generate email draft");
  }

  return response.json();
}

export async function updateEmailDraft(draftId, draft) {
  const response = await fetch(
    `${API_URL}/email-drafts/${draftId}`,
    {
      method: "PUT",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(draft),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to update email draft");
  }

  return response.json();
}

export async function sendEmailDraft(draftId) {
  const response = await fetch(
    `${API_URL}/email-drafts/${draftId}/send`,
    {
      method: "POST",
      credentials: "include",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to send email");
  }

  return result;
}

export async function updateDraftApproval(
  draftId,
  approvalStatus,
  rejectionReason = null
) {
  const response = await fetch(
    `${API_URL}/email-drafts/${draftId}/approval`,
    {
      method: "PATCH",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        approvalStatus,
        rejectionReason,
      }),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Failed to update draft approval"
    );
  }

  return result;
}

export async function getApprovalHistory() {
  const response = await fetch(
    `${API_URL}/email-drafts/approval-history`,
    {
      credentials: "include",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Failed to fetch approval history"
    );
  }

  return result;
}
