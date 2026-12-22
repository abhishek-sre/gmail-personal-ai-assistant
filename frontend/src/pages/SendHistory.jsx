import { useEffect, useState } from "react";
import { getEmailSendHistory } from "../services/email-send-history.service";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function SendHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchHistory() {
      try {
        const result = await getEmailSendHistory();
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
    return <p>Loading email history...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return (

    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-2xl font-semibold">
           History
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Track all send email history.
        </p>
      </div>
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
                        {history.map((item) => (
                            <TableRow 
                            className="cursor-pointer hover:bg-muted/50" 
                            >
                                <TableCell className="max-w-xs truncate font-medium">{item.subject}</TableCell>
                                <TableCell className="max-w-xs truncate font-medium">
                                    {item.recipient}
                                </TableCell>
                                <TableCell className="max-w-xs truncate font-medium">
                                     <span
                                    className={
                                        item.status === "SENT"
                                        ? "text-green-600"
                                        : "text-red-500"
                                    }
                                    >
                                    {item.status}
                                    </span>
                                </TableCell>
                                <TableCell className="max-w-xs truncate font-medium">
                                    {new Date(item.created_at).toLocaleString()}
                                </TableCell>
                                {history.length === 0 && (
                                    <TableCell className="max-w-xs truncate font-medium">
                                        No email history found.
                                    </TableCell>
                                )}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    </div>
  );
}