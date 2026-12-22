import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getApprovalHistory } from "@/services/email-draft.service";

export default function ApprovalHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchHistory() {
      try {
        const result = await getApprovalHistory();
        setHistory(result.data || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchHistory();
  }, []);

  if (loading) {
    return <p className="p-6">Loading approval history...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-500">{error}</p>;
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-2xl font-semibold">
          Approval History
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Track all approved and rejected email drafts.
        </p>
      </div>

      {history.length === 0 ? (
        <p className="text-muted-foreground">
          No approval history available.
        </p>
      ) : (
        <Card  className="text-left">
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Draft ID</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Rejection Reason</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {history.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.draft_id}</TableCell>

                    <TableCell>
                      <span
                        className={
                          item.approval_status === "APPROVED"
                            ? "text-green-600 font-medium"
                            : "text-red-600 font-medium"
                        }
                      >
                        {item.approval_status}
                      </span>
                    </TableCell>

                    <TableCell>
                      {item.rejection_reason || "—"}
                    </TableCell>

                    <TableCell>
                      {new Date(
                        item.created_at
                      ).toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}