import React, { useState } from "react";
import { LeftSidebar } from "@/app/components/LeftSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";
import { Badge } from "@/app/components/ui/badge";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
} from "@/app/components/ui/pagination";
import {
  FileText,
  Search,
  Info,
  AlertTriangle,
  XCircle,
  CheckCircle,
  Activity,
} from "lucide-react";

interface Log {
  id: string;
  timestamp: string;
  level: "info" | "warning" | "error" | "success";
  category: string;
  message: string;
  user?: string;
  ip?: string;
}

// Mock log data
const generateLogs = (): Log[] => [
  {
    id: "L001",
    timestamp: "2026-06-02 10:23:45",
    level: "info",
    category: "Authentication",
    message: "User login successful",
    user: "john.smith@email.com",
    ip: "192.168.1.1",
  },
  {
    id: "L002",
    timestamp: "2026-06-02 10:22:15",
    level: "success",
    category: "Transaction",
    message: "Payment processed successfully - ₦1,200",
    user: "emma.j@email.com",
    ip: "192.168.1.5",
  },
  {
    id: "L003",
    timestamp: "2026-06-02 10:20:33",
    level: "warning",
    category: "System",
    message: "High memory usage detected: 82%",
    ip: "system",
  },
  {
    id: "L004",
    timestamp: "2026-06-02 10:18:12",
    level: "info",
    category: "User Management",
    message: "New user registration",
    user: "newuser@email.com",
    ip: "192.168.1.12",
  },
  {
    id: "L005",
    timestamp: "2026-06-02 10:15:47",
    level: "error",
    category: "Payment",
    message: "Payment gateway timeout - retrying",
    user: "sarah.davis@email.com",
    ip: "192.168.1.8",
  },
  {
    id: "L006",
    timestamp: "2026-06-02 10:12:28",
    level: "info",
    category: "Listing",
    message: "New listing created: iPhone 15 Pro",
    user: "john.smith@email.com",
    ip: "192.168.1.1",
  },
  {
    id: "L007",
    timestamp: "2026-06-02 10:10:05",
    level: "warning",
    category: "Security",
    message: "Multiple failed login attempts detected",
    user: "unknown@email.com",
    ip: "45.123.45.67",
  },
  {
    id: "L008",
    timestamp: "2026-06-02 10:08:19",
    level: "success",
    category: "Report",
    message: "Report resolved and closed",
    user: "admin@marketplace.com",
    ip: "192.168.1.100",
  },
  {
    id: "L009",
    timestamp: "2026-06-02 10:05:42",
    level: "info",
    category: "Search",
    message: "Search query executed: 'laptops'",
    user: "david.w@email.com",
    ip: "192.168.1.15",
  },
  {
    id: "L010",
    timestamp: "2026-06-02 10:03:11",
    level: "error",
    category: "Database",
    message: "Query timeout on reports table",
    ip: "system",
  },
  {
    id: "L011",
    timestamp: "2026-06-02 10:00:56",
    level: "info",
    category: "Authentication",
    message: "User logout",
    user: "lisa.a@email.com",
    ip: "192.168.1.22",
  },
  {
    id: "L012",
    timestamp: "2026-06-02 09:58:34",
    level: "success",
    category: "Subscription",
    message: "Subscription upgraded to Elite",
    user: "emma.j@email.com",
    ip: "192.168.1.5",
  },
  {
    id: "L013",
    timestamp: "2026-06-02 09:55:17",
    level: "warning",
    category: "Storage",
    message: "Storage usage at 65% capacity",
    ip: "system",
  },
  {
    id: "L014",
    timestamp: "2026-06-02 09:52:49",
    level: "info",
    category: "Transaction",
    message: "Transaction initiated - ₦450",
    user: "michael.brown@email.com",
    ip: "192.168.1.30",
  },
  {
    id: "L015",
    timestamp: "2026-06-02 09:50:22",
    level: "info",
    category: "System",
    message: "Scheduled backup completed successfully",
    ip: "system",
  },
];

export function LogsPage() {
  const logs = generateLogs();
  const [searchQuery, setSearchQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Get unique categories
  const categories = Array.from(new Set(logs.map(l => l.category)));

  // Filter logs
  const filteredLogs = logs.filter((log) => {
    if (levelFilter !== "all" && log.level !== levelFilter) return false;
    if (categoryFilter !== "all" && log.category !== categoryFilter) return false;

    if (!searchQuery) return true;

    const searchLower = searchQuery.toLowerCase();
    return (
      log.message.toLowerCase().includes(searchLower) ||
      log.category.toLowerCase().includes(searchLower) ||
      log.user?.toLowerCase().includes(searchLower) ||
      log.id.toLowerCase().includes(searchLower)
    );
  });

  // Pagination
  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedLogs = filteredLogs.slice(startIndex, endIndex);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, levelFilter, categoryFilter]);

  const getLevelIcon = (level: string) => {
    switch (level) {
      case "info":
        return <Info className="h-4 w-4 text-blue-600" />;
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      case "error":
        return <XCircle className="h-4 w-4 text-red-600" />;
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      default:
        return <Activity className="h-4 w-4 text-gray-600" />;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "info":
        return "bg-blue-100 text-blue-800";
      case "warning":
        return "bg-yellow-100 text-yellow-800";
      case "error":
        return "bg-red-100 text-red-800";
      case "success":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <LeftSidebar />

      <div className="flex-1">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="px-6 py-4 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">System Logs</h1>
                <p className="text-sm text-gray-500 mt-1">
                  Monitor and track system activities
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Total Logs</p>
                <p className="text-2xl font-bold">{logs.length}</p>
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <div className="flex gap-2">
                <Select value={levelFilter} onValueChange={setLevelFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="info">Info</SelectItem>
                    <SelectItem value="success">Success</SelectItem>
                    <SelectItem value="warning">Warning</SelectItem>
                    <SelectItem value="error">Error</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search logs by message, user, or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Activity Log
              </CardTitle>
            </CardHeader>
            <CardContent>
              {paginatedLogs.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  No logs found matching your filters
                </div>
              ) : (
                <>
                  <div className="space-y-2">
                    {paginatedLogs.map((log) => (
                      <div
                        key={log.id}
                        className="flex items-start gap-4 p-3 rounded-lg border hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex-shrink-0 mt-1">
                          {getLevelIcon(log.level)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <Badge className={getLevelColor(log.level)}>
                                {log.level}
                              </Badge>
                              <Badge variant="outline">{log.category}</Badge>
                            </div>
                            <span className="text-xs text-gray-500 whitespace-nowrap">
                              {log.timestamp}
                            </span>
                          </div>
                          <p className="text-sm font-medium text-gray-900 mb-1">
                            {log.message}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            {log.user && <span>User: {log.user}</span>}
                            {log.ip && <span>IP: {log.ip}</span>}
                            <span>ID: {log.id}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <div className="flex items-center justify-between pt-4 border-t mt-4">
                      <p className="text-sm text-gray-500">
                        Showing {startIndex + 1} to {Math.min(endIndex, filteredLogs.length)} of {filteredLogs.length} logs
                      </p>
                      <Pagination>
                        <PaginationContent>
                          <PaginationItem>
                            <PaginationPrevious
                              asButton
                              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                              className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                            />
                          </PaginationItem>
                          <PaginationItem>
                            <span className="text-sm px-4">
                              Page {currentPage} of {totalPages}
                            </span>
                          </PaginationItem>
                          <PaginationItem>
                            <PaginationNext
                              asButton
                              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                              className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                            />
                          </PaginationItem>
                        </PaginationContent>
                      </Pagination>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
