
import { useEffect, useState } from "react";
import DOMPurify from "dompurify";
import {
  getEmailClassifications,
  getLatestEmails,
  classifyLatestEmails,
} from "@/services/email-classification.service";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { generateEmailDraft } from "@/services/email-draft.service";
import { generateEmailSummary } from "@/services/email-summary.service";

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
import { Button } from "@/components/ui/button";


export default function Inbox() {
  const [classifying, setClassifying] = useState(false);
  const [classifyMessage, setClassifyMessage] = useState("");
  const [selectedEmail, setSelectedEmail] = useState(null);
  const [classifications, setClassifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [generatingDraft, setGeneratingDraft] = useState(false);
  const [draftMessage, setDraftMessage] = useState("");
  const [generatingSummary, setGeneratingSummary] = useState(false);
  const [emailSummary, setEmailSummary] = useState(null);
  const [summaryMessage, setSummaryMessage] = useState("");

  useEffect(() => {
    async function loadInbox() {
      try {
        const [emailResult, classificationResult] = await Promise.all([
          getLatestEmails(),
          getEmailClassifications(),
        ]);

        const emails = emailResult.data;
        const classifications = classificationResult.data;

        const classificationMap = new Map(
          classifications.map((item) => [item.email_id, item])
        );

        const mergedEmails = emails.map((email) => ({
          ...email,
          ...(classificationMap.get(email.id) || {}),
        }));

        setClassifications(mergedEmails);
      } catch (error) {
        console.error("Inbox Loading Error:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }
    loadInbox();
  }, []);


  async function handleClassifyLatest() {
    try {
      setClassifying(true);
      setClassifyMessage("");

      const result = await classifyLatestEmails();

      setClassifyMessage(
        result.message || `${result.count} emails classified successfully`
      );

      // Refresh Inbox data
      const [emailResult, classificationResult] = await Promise.all([
        getLatestEmails(),
        getEmailClassifications(),
      ]);

      const classificationMap = new Map(
        classificationResult.data.map((item) => [item.email_id, item])
      );

      const mergedEmails = emailResult.data.map((email) => ({
        ...email,
        ...(classificationMap.get(email.id) || {}),
      }));

      setClassifications(mergedEmails);

    } catch (error) {
      setClassifyMessage(error.message);
    } finally {
      setClassifying(false);
    }
  }

  async function handleGenerateDraft() {
    try {
      setGeneratingDraft(true);
      setDraftMessage("");

      const result = await generateEmailDraft(selectedEmail.id);

      setDraftMessage("AI Draft generated successfully!");

      console.log("Generated Draft:", result.data);
    } catch (error) {
      console.error("Generate Draft Error:", error);
      setDraftMessage(error.message);
    } finally {
      setGeneratingDraft(false);
    }
  }


  async function handleGenerateSummary() {
      try {
        setGeneratingSummary(true);
        setSummaryMessage("");
        setEmailSummary(null);

        const result = await generateEmailSummary(selectedEmail);

        setEmailSummary(result);
        setSummaryMessage("AI Summary generated successfully!");

      } catch (error) {
        console.error("Generate Summary Error:", error);
        setSummaryMessage(error.message);
      } finally {
        setGeneratingSummary(false);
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

        <button
          onClick={handleClassifyLatest}
          disabled={classifying}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
        >
          {classifying ? "Classifying..." : "✨ Classify Latest Emails"}
        </button>
      </div>

      {classifyMessage && (
        <p className="text-sm text-green-600">
          {classifyMessage}
        </p>
      )}

       {loading && <p>Loading classifications...</p>}
       {error && <p className="text-red-500">{error}</p>}

      <Card  className="text-left">
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Sender</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Priority</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {!loading && classifications.map((email) => (
                <TableRow 
                key={email.id} 
                className={`cursor-pointer hover:bg-muted/50 ${
                      email.priority === "HIGH"
                        ? "bg-red-50 "
                        : email.priority === "MEDIUM"
                        ? "bg-yellow-50"
                        : email.priority === "LOW"
                        ? "bg-green-50"
                        : "bg-gray-50"
                    }`} 
                onClick={() => setSelectedEmail(email)}>
                  <TableCell className="max-w-xs truncate font-medium">{email.sender}</TableCell>

                  <TableCell>
                    <div className="max-w-xs truncate font-medium">
                      {email.subject}
                    </div>
                  </TableCell>

                  <TableCell>{email.category || "Not Classified"}</TableCell>

                  <TableCell>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      email.priority === "HIGH"
                        ? "bg-red-100 text-red-700"
                        : email.priority === "MEDIUM"
                        ? "bg-yellow-100 text-yellow-700"
                        : email.priority === "LOW"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-700"
                    }`}>
                      {email.priority || "PENDING"}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

     <Dialog
        open={!!selectedEmail}
        onOpenChange={(open) => {
          if (!open) setSelectedEmail(null);
        }}
      >
        <DialogContent className="flex h-[90vh] w-[65vw] flex-col overflow-hidden sm:!max-w-[65vw]">

        {selectedEmail && (
          <>
            {/* Fixed Email Header */}
            <div className="shrink-0 space-y-3">
              <DialogHeader>
                <DialogTitle>{selectedEmail.subject}</DialogTitle>
                <DialogDescription>
                  From: {selectedEmail.sender}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-2 border-b pb-4">
                <p className="text-sm text-muted-foreground">
                  Date: {selectedEmail.date}
                </p>

                <p className="text-sm">
                  Category: {selectedEmail.category || "Not Classified"}
                </p>

                <p className="text-sm">
                  AI Summary: {selectedEmail.summary || "Not available"}
                </p>
              </div>
            </div>

            {/* Scrollable Email Body */}
            <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden pt-4">
              <div
                className="
                  w-full
                  min-w-0
                  max-w-full
                  whitespace-normal
                  break-all
                  text-sm
                  leading-6
                  [&_*]:!max-w-full
                  [&_img]:h-auto
                  [&_img]:object-contain
                  [&_table]:!table-fixed
                  [&_td]:break-words
                  [&_th]:break-words
                "
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(
                    selectedEmail.body || selectedEmail.snippet || ""
                  ),
                }}
              />
            </div>
            <Button
              onClick={handleGenerateSummary}
              disabled={generatingSummary}
              variant="outline"
            >
              {generatingSummary ? "Generating Summary..." : "✨ Generate AI Summary"}
            </Button>
            <Button
              onClick={handleGenerateDraft}
              disabled={generatingDraft}
            >
              {generatingDraft ? "Generating..." : "Generate AI Draft"}
            </Button>

            {draftMessage && (
              <p className="text-sm text-muted-foreground">
                {draftMessage}
              </p>
            )}

            {summaryMessage && (
              <p className="text-sm text-muted-foreground">
                {summaryMessage}
              </p>
            )}

            {emailSummary && (
              <div className="max-h-64 space-y-3 overflow-y-auto rounded-lg border p-4 text-sm text-left">

                <div>
                  <h3 className="font-semibold">AI Summary</h3>
                  <p className="mt-1">{emailSummary.summary}</p>
                </div>

                <div className="text-left">
                  <h3 className="font-semibold">Key Points</h3>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-left">
                    {emailSummary.keyPoints.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="text-left">
                  <h3 className="font-semibold">Action Required</h3>
                  <p className="mt-1">
                    {emailSummary.actionRequired ? "Yes" : "No"}
                  </p>
                </div>

                <div className="text-left">
                  <h3 className="font-semibold">Action Items</h3>
                  {emailSummary.actionItems.length > 0 ? (
                    <ul className="mt-1 list-disc space-y-1 pl-5">
                      {emailSummary.actionItems.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1">No action items.</p>
                  )}
                </div>

                <div className="text-left">
                  <h3 className="font-semibold">Deadline</h3>
                  <p className="mt-1">
                    {emailSummary.deadline || "No deadline mentioned"}
                  </p>
                </div>

              </div>
            )}

          </>
        )}

      </DialogContent>
      </Dialog>
    </div>
  );
}
