import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

import {
  getEmailDrafts,
  updateEmailDraft,
  sendEmailDraft,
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


function Drafts() {

    const [drafts, setDrafts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedEmail, setSelectedEmail] = useState(null);
    const [editingDraft, setEditingDraft] = useState(null);
    const [saving, setSaving] = useState(false);
    const [sending, setSending] = useState(false);
    const [sendMessage, setSendMessage] = useState("");


    useEffect(() => {
        async function fetchDrafts() {
        try {
            const result = await getEmailDrafts();
            setDrafts(result.data || []);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
        }

        fetchDrafts();
    }, []);


    function handleEdit(draft) {
    setEditingDraft({ ...draft });
    }

    async function handleSave() {
    try {
        setSaving(true);

        const result = await updateEmailDraft(
        editingDraft.id,
        {
            recipient: editingDraft.recipient,
            subject: editingDraft.subject,
            body: editingDraft.body,
        }
        );

        setDrafts((prevDrafts) =>
        prevDrafts.map((draft) =>
            draft.id === result.data.id ? result.data : draft
        )
        );

        setSelectedEmail(result.data);
        setEditingDraft(null);
    } catch (error) {
        console.error("Update draft error:", error);
        alert(error.message);
    } finally {
        setSaving(false);
    }
    }

  if (loading) {
    return <p className="p-6">Loading drafts...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-500">{error}</p>;
  }


  async function handleSendEmail() {
    try {
        setSending(true);
        setSendMessage("");

        const result = await sendEmailDraft(selectedEmail.id);

        const sentDraft = result.data.draft;

        // Update drafts list
        setDrafts((prevDrafts) =>
            prevDrafts.map((draft) =>
                String(draft.id) === String(sentDraft.id)
                ? sentDraft
                : draft
            )
        );

        // Update currently selected draft
        setSelectedEmail(sentDraft);
        setSendMessage("Email sent successfully!");

    } catch (error) {
        console.error("Send Email Error:", error);
        setSendMessage(error.message);
    } finally {
        setSending(false);
    }
    }

  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-left">Inbox</h2>
          <p className="mt-1 text-sm text-gray-500">
            Manage your emails with your AI assistant.
          </p>
        </div>
      </div>

        {drafts.length === 0 ? (
            <p className="text-muted-foreground">
            No drafts available.
            </p>
        ) : (

        <Card  className="text-left">
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow >
                        <TableHead>Sender</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Priority</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {drafts.map((draft) => (
                            <TableRow 
                            onClick={() => setSelectedEmail(draft)}
                            key={draft.id} 
                            className="cursor-pointer hover:bg-muted/50" 
                            >
                                <TableCell className="max-w-xs truncate font-medium">{draft.subject}</TableCell>
                                <TableCell className="max-w-xs truncate font-medium">
                                    {draft.status}
                                </TableCell>
                                <TableCell className="max-w-xs truncate font-medium">{draft.recipient}</TableCell>
                                <TableCell className="max-w-xs truncate font-medium">{draft.body}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
        )}
       <Dialog
        open={!!selectedEmail}
        onOpenChange={(open) => {
            if (!open) {
            setSelectedEmail(null);
            setEditingDraft(null);
            }
        }}
        >
        <DialogContent className="flex h-[90vh] w-[75vw] flex-col overflow-hidden sm:!max-w-[75vw]">
            {selectedEmail && (
            <>
                {/* Fixed Header */}
                <div className="shrink-0 space-y-3">
                <DialogHeader>
                    <DialogTitle>
                    {editingDraft
                        ? "Edit Email Draft"
                        : selectedEmail.subject}
                    </DialogTitle>
                </DialogHeader>

                <DialogDescription>
                    Status: {selectedEmail.status}
                </DialogDescription>
                </div>

                {/* Recipient */}
                <div className="shrink-0 space-y-2 border-b pb-4">
                <label className="text-sm font-medium">
                    To:
                </label>

                {editingDraft ? (
                    <input
                    className="w-full rounded-lg border p-2 text-sm"
                    value={editingDraft.recipient}
                    onChange={(e) =>
                        setEditingDraft({
                        ...editingDraft,
                        recipient: e.target.value,
                        })
                    }
                    />
                ) : (
                    <p className="text-sm">
                    {selectedEmail.recipient}
                    </p>
                )}

                {/* Subject */}
                {editingDraft && (
                    <div className="space-y-2 pt-2">
                    <label className="text-sm font-medium">
                        Subject
                    </label>

                    <input
                        className="w-full rounded-lg border p-2 text-sm"
                        value={editingDraft.subject}
                        onChange={(e) =>
                        setEditingDraft({
                            ...editingDraft,
                            subject: e.target.value,
                        })
                        }
                    />
                    </div>
                )}
                </div>

                {/* Scrollable Email Body */}
                <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden pt-4">
                {editingDraft ? (
                    <textarea
                    rows={15}
                    className="min-h-[300px] w-full resize-y rounded-lg border p-3 text-sm leading-6"
                    value={editingDraft.body}
                    onChange={(e) =>
                        setEditingDraft({
                        ...editingDraft,
                        body: e.target.value,
                        })
                    }
                    />
                ) : (
                    <p className="whitespace-pre-wrap text-sm leading-6">
                    {selectedEmail.body}
                    </p>
                )}
                </div>

                {/* Footer Actions */}
                <div className="flex shrink-0 justify-end gap-2 border-t pt-3">
                {editingDraft ? (
                    <>
                    <button
                        onClick={() => setEditingDraft(null)}
                        disabled={saving}
                        className="rounded-lg border px-4 py-2 text-sm"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground disabled:opacity-50"
                    >
                        {saving ? "Saving..." : "Save Changes"}
                    </button>
                    </>
                ) : (
                    <button
                    onClick={() =>
                        setEditingDraft({ ...selectedEmail })
                    }
                    className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground"
                    >
                    Edit Draft
                    </button>
                )}

                {!editingDraft &&
                    selectedEmail.status === "PENDING" &&
                    selectedEmail.approval_status === "APPROVED" && (
                <button
                    onClick={handleSendEmail}
                    disabled={sending}
                    className="rounded-lg bg-green-600 px-4 py-2 text-sm text-white disabled:opacity-50"
                >
                    {sending ? "Sending..." : "Send Email"}
                </button>
                )}

                {sendMessage && (
                <p className="text-sm text-muted-foreground">
                    {sendMessage}
                </p>
                )}
                </div>
            </>
            )}
        </DialogContent>
        </Dialog>
    </div>
  );
}

export default Drafts;