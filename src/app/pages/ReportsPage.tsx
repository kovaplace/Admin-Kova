import { useState } from "react";
import { useNavigate } from "react-router";
import { LeftSidebar } from "@/app/components/LeftSidebar";
import { reports, getUserById } from "@/app/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";
import { Flag, Eye, Search } from "lucide-react";

export function ReportsPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "reviewed":
        return "bg-blue-100 text-blue-800";
      case "resolved":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Get unique categories from reported users
  const categories = Array.from(
    new Set(
      reports.map(r => {
        const reported = getUserById(r.reportedUserId);
        return reported?.primaryCategory;
      }).filter(Boolean)
    )
  );

  // Filter reports based on search query, status, and category
  const filteredReports = reports.filter((report) => {
    // Filter by status
    if (statusFilter !== "all" && report.status !== statusFilter) return false;

    // Filter by category
    if (categoryFilter !== "all") {
      const reportedUser = getUserById(report.reportedUserId);
      if (reportedUser?.primaryCategory !== categoryFilter) return false;
    }

    // Filter by search query
    if (!searchQuery) return true;

    const searchLower = searchQuery.toLowerCase();
    const reporter = getUserById(report.reporterId);
    const reported = getUserById(report.reportedUserId);

    return (
      reporter?.name.toLowerCase().includes(searchLower) ||
      reporter?.email.toLowerCase().includes(searchLower) ||
      reported?.name.toLowerCase().includes(searchLower) ||
      reported?.email.toLowerCase().includes(searchLower) ||
      report.reason.toLowerCase().includes(searchLower) ||
      report.id.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div className="flex min-h-screen bg-gray-50">
      <LeftSidebar />

      <div className="flex-1">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="px-6 py-4 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
                <p className="text-sm text-gray-500 mt-1">
                  Manage user misconduct reports
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Total Reports</p>
                <p className="text-2xl font-bold">{reports.length}</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="reviewed">Reviewed</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category!}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by name, email, report ID, or reason..."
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
          {filteredReports.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-gray-500">No reports found matching your search</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {filteredReports.map((report) => {
              const reporter = getUserById(report.reporterId);
              const reported = getUserById(report.reportedUserId);

              return (
                <Card key={report.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="bg-red-100 p-3 rounded-lg">
                          <Flag className="h-5 w-5 text-red-600" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{report.reason}</CardTitle>
                          <p className="text-sm text-gray-500 mt-1">
                            Report ID: {report.id}
                          </p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(report.status)}>
                        {report.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <p className="text-gray-700">{report.description}</p>

                      <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Reporter</p>
                          <p className="font-medium">{reporter?.name || "Unknown"}</p>
                          <p className="text-sm text-gray-500">{reporter?.email}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Reported User</p>
                          <p className="font-medium">{reported?.name || "Unknown"}</p>
                          <p className="text-sm text-gray-500">{reported?.email}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t">
                        <p className="text-sm text-gray-500">
                          Reported on {new Date(report.date).toLocaleDateString()}
                        </p>
                        <Button
                          onClick={() => navigate(`/reports/${report.id}`)}
                          className="gap-2"
                        >
                          <Eye className="h-4 w-4" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          )}
        </main>
      </div>
    </div>
  );
}
