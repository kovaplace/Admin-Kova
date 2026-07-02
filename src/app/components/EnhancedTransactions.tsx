import { useState } from "react";
import { useNavigate } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/components/ui/table";
import { Badge } from "@/app/components/ui/badge";
import { Input } from "@/app/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";
import { Button } from "@/app/components/ui/button";
import { Search, ArrowRight, Flag, Eye } from "lucide-react";
import { transactions, getUserById, getListingById, type Transaction } from "@/app/data/mockData";

export function EnhancedTransactions() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [reportFilter, setReportFilter] = useState<string>("all");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "default";
      case "pending":
        return "secondary";
      case "cancelled":
        return "destructive";
      default:
        return "default";
    }
  };

  // Filter transactions based on search query and report status
  const filteredTransactions = transactions.filter((transaction) => {
    // Filter by report status
    if (reportFilter === "reported" && !transaction.reportId) return false;
    if (reportFilter === "non-reported" && transaction.reportId) return false;

    // Filter by search query
    if (!searchQuery) return true;

    const buyer = getUserById(transaction.buyerId);
    const seller = getUserById(transaction.sellerId);
    const listing = getListingById(transaction.listingId);

    const searchLower = searchQuery.toLowerCase();

    return (
      transaction.id.toLowerCase().includes(searchLower) ||
      buyer?.name.toLowerCase().includes(searchLower) ||
      seller?.name.toLowerCase().includes(searchLower) ||
      listing?.title.toLowerCase().includes(searchLower) ||
      transaction.location.toLowerCase().includes(searchLower)
    );
  });

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle>All Transactions</CardTitle>
            <div className="flex gap-2">
              <Select value={reportFilter} onValueChange={setReportFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by reports" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Transactions</SelectItem>
                  <SelectItem value="reported">Reported Only</SelectItem>
                  <SelectItem value="non-reported">Non-Reported Only</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search by user name, transaction ID, or item..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transaction ID</TableHead>
                <TableHead>Buyer</TableHead>
                <TableHead className="text-center">→</TableHead>
                <TableHead>Seller</TableHead>
                <TableHead>Item</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTransactions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={10} className="text-center py-8 text-gray-500">
                    No transactions found
                  </TableCell>
                </TableRow>
              ) : (
                filteredTransactions.map((transaction) => {
                  const buyer = getUserById(transaction.buyerId);
                  const seller = getUserById(transaction.sellerId);
                  const listing = getListingById(transaction.listingId);

                  return (
                    <TableRow key={transaction.id}>
                      <TableCell className="font-mono text-sm">{transaction.id}</TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-medium">{buyer?.name || "Unknown"}</span>
                          <span className="text-xs text-gray-500">{buyer?.email || ""}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <ArrowRight className="h-4 w-4 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-medium">{seller?.name || "Unknown"}</span>
                          <span className="text-xs text-gray-500">{seller?.email || ""}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-medium">{listing?.title || "Unknown Item"}</span>
                          <Badge
                            variant={listing?.type === "product" ? "default" : "secondary"}
                            className="w-fit mt-1"
                          >
                            {listing?.type === "product" ? "Product" : "Property"}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {transaction.location}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="text-sm">{transaction.date}</span>
                          <span className="text-xs text-gray-500">{transaction.time}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Badge variant={getStatusColor(transaction.status)}>
                            {transaction.status}
                          </Badge>
                          {transaction.reportId && (
                            <Badge className="bg-red-100 text-red-800 gap-1">
                              <Flag className="h-3 w-3" />
                              Reported
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        ₦{transaction.amount.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-center gap-2">
                          {transaction.reportId && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => navigate(`/reports/${transaction.reportId}`)}
                              className="gap-1"
                            >
                              <Flag className="h-3 w-3" />
                              View Report
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
