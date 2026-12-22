import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  getEmailDrafts,
  updateDraftApproval,
} from "@/services/email-draft.service";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";


import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export default function Approvals() {

    const [drafts, setDrafts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedDraft, setSelectedDraft] = useState(null);
    const [processing, setProcessing] = useState(false);
    const [actionMessage, setActionMessage] = useState("");
    const [rejectionReason, setRejectionReason] = useState("");
    const [showRejectForm, setShowRejectForm] = useState(false);

  useEffect(() => {
    async function fetchPendingApprovals() {
      try {
        const result = await getEmailDrafts();

        const pendingDrafts = (result.data || []).filter(
          (draft) =>
            draft.status === "PENDING" &&
            draft.approval_status === "PENDING"
        );

        setDrafts(pendingDrafts);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPendingApprovals();
  }, []);

  if (loading) {
    return <p className="p-6">Loading approvals...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-500">{error}</p>;
  }

  async function handleApproval(approvalStatus) {

  if (
    approvalStatus === "REJECTED" &&
    !rejectionReason.trim()
    ) {
    setActionMessage("Please enter a rejection reason.");
    return;
    }

    try {
        setProcessing(true);
        setActionMessage("");

        console.log("Approval Status:", approvalStatus);
console.log("Rejection Reason:", rejectionReason);

await updateDraftApproval(
  selectedDraft.id,
  approvalStatus,
  approvalStatus === "REJECTED"
    ? rejectionReason.trim()
    : null
);

        setDrafts((prevDrafts) =>
        prevDrafts.filter(
            (draft) => String(draft.id) !== String(selectedDraft.id)
        )
        );

        setSelectedDraft(null);

        setActionMessage(
        `Draft ${approvalStatus.toLowerCase()} successfully!`
        );
    } catch (error) {
        setActionMessage(error.message);
    } finally {
        setProcessing(false);
    }
    }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-2xl font-semibold">
          Pending Approvals
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Review AI-generated email drafts before sending.
        </p>
      </div>

      {drafts.length === 0 ? (
        <p className="text-muted-foreground">
          No pending approvals available.
        </p>
      ) : (
        <Card className="text-left">
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Recipient</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Created At</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {drafts.map((draft) => (
                  <TableRow key={draft.id} onClick={() => setSelectedDraft(draft)} className="cursor-pointer hover:bg-muted/50">
                    <TableCell>{draft.recipient}</TableCell>
                    <TableCell>{draft.subject}</TableCell>
                    <TableCell>
                      {new Date(draft.created_at).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      {draft.approval_status}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      <Dialog
        open={!!selectedDraft}
        onOpenChange={(open) => {
            if (!open) setSelectedDraft(null);
        }}
        >
        <DialogContent className="flex h-[90vh] w-[75vw] flex-col overflow-hidden sm:!max-w-[75vw]">
            {selectedDraft && (
            <>
                <DialogHeader>
                <DialogTitle>
                    {selectedDraft.subject}
                </DialogTitle>

                <DialogDescription>
                    Review AI-generated email draft
                </DialogDescription>
                </DialogHeader>

                <div className="space-y-3 border-b pb-4">
                <div>
                    <label className="text-sm font-medium">To:</label>
                    <p className="text-sm">{selectedDraft.recipient}</p>
                </div>

                <div>
                    <label className="text-sm font-medium">Subject:</label>
                    <p className="text-sm">{selectedDraft.subject}</p>
                </div>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto pt-4">
                <p className="whitespace-pre-wrap text-sm leading-6">
                    {selectedDraft.body}
                </p>
                </div>


                {showRejectForm && (
                <div className="space-y-2 border-t pt-4">
                    <label className="text-sm font-medium">
                    Reason for rejection
                    </label>

                    <textarea
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Explain why this draft is rejected..."
                    rows={3}
                    className="w-full rounded-lg border p-3 text-sm"
                    />
                </div>
                )}

                <div className="flex shrink-0 justify-end gap-3 border-t pt-4">
                    {showRejectForm ? (
                        <>
                        <button
                            onClick={() => {
                            setShowRejectForm(false);
                            setRejectionReason("");
                            setActionMessage("");
                            }}
                            disabled={processing}
                            className="rounded-lg border px-4 py-2 text-sm disabled:opacity-50"
                        >
                            Cancel
                        </button>

                        <button
                            onClick={() => handleApproval("REJECTED")}
                            disabled={processing || !rejectionReason.trim()}
                            className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white disabled:opacity-50"
                        >
                            {processing ? "Processing..." : "Confirm Rejection"}
                        </button>
                        </>
                    ) : (
                        <>
                        <button
                            onClick={() => {
                            setShowRejectForm(true);
                            setRejectionReason("");
                            }}
                            disabled={processing}
                            className="rounded-lg border border-red-500 px-4 py-2 text-sm text-red-600 disabled:opacity-50"
                        >
                            Reject
                        </button>

                        <button
                            onClick={() => handleApproval("APPROVED")}
                            disabled={processing}
                            className="rounded-lg bg-green-600 px-4 py-2 text-sm text-white disabled:opacity-50"
                        >
                            {processing ? "Processing..." : "Approve"}
                        </button>
                        </>
                    )}
                    </div>
            </>
            )}
        </DialogContent>
        </Dialog>
    </div>
  );
}