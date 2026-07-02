import React, { useState } from "react";
import { useNavigate } from "react-router";
import { LeftSidebar } from "@/app/components/LeftSidebar";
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
import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
} from "@/app/components/ui/pagination";
import { Search, Star, TrendingUp, Trophy, DollarSign, UserCheck, Flag } from "lucide-react";
import { users, getReportsAgainstUser } from "@/app/data/mockData";

export function UsersPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Get unique categories
  const categories = Array.from(new Set(users.map(u => u.primaryCategory).filter(Boolean)));

  // Get top sellers and top agents
  const topSellers = [...users]
    .filter(u => u.role === "seller" || u.role === "both")
    .sort((a, b) => b.totalEarnings - a.totalEarnings)
    .slice(0, 5);

  const topAgents = [...users]
    .filter(u => u.primaryCategory === "Agent")
    .sort((a, b) => b.totalEarnings - a.totalEarnings)
    .slice(0, 5);

  // Filter users based on search query, category, and role
  const filteredUsers = users.filter((user) => {
    // Filter by category
    if (categoryFilter !== "all" && user.primaryCategory !== categoryFilter) return false;

    // Filter by role
    if (roleFilter !== "all" && user.role !== roleFilter) return false;

    // Filter by search query
    if (!searchQuery) return true;

    const searchLower = searchQuery.toLowerCase();

    return (
      user.name.toLowerCase().includes(searchLower) ||
      user.email.toLowerCase().includes(searchLower) ||
      user.location.toLowerCase().includes(searchLower) ||
      user.id.toLowerCase().includes(searchLower) ||
      user.primaryCategory?.toLowerCase().includes(searchLower)
    );
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

  // Reset to page 1 when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, categoryFilter, roleFilter]);

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case "seller":
        return "default";
      case "buyer":
        return "secondary";
      case "both":
        return "outline";
      default:
        return "default";
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <LeftSidebar />

      <div className="flex-1">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Users</h1>
                <p className="text-sm text-gray-500 mt-1">
                  Manage and view all platform users
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Total Users</p>
                <p className="text-2xl font-bold">{users.length}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6">
          {/* Top Sellers and Top Agents */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Top Sellers */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-500" />
                  Top Sellers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topSellers.map((seller, index) => (
                    <div
                      key={seller.id}
                      onClick={() => navigate(`/users/${seller.id}`)}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#07B461] text-white font-bold text-sm">
                        #{index + 1}
                      </div>
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={seller.avatar} alt={seller.name} />
                        <AvatarFallback>{seller.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{seller.name}</p>
                        <p className="text-sm text-gray-500">{seller.primaryCategory}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-600">₦{seller.totalEarnings.toLocaleString()}</p>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span>{seller.rating}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Agents */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserCheck className="h-5 w-5 text-purple-500" />
                  Top Agents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topAgents.length === 0 ? (
                    <p className="text-gray-500 text-sm text-center py-4">No agents found</p>
                  ) : (
                    topAgents.map((agent, index) => (
                      <div
                        key={agent.id}
                        onClick={() => navigate(`/users/${agent.id}`)}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-500 text-white font-bold text-sm">
                          #{index + 1}
                        </div>
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={agent.avatar} alt={agent.name} />
                          <AvatarFallback>{agent.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{agent.name}</p>
                          <p className="text-sm text-gray-500">{agent.role}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-purple-600">₦{agent.totalEarnings.toLocaleString()}</p>
                          <div className="flex items-center gap-1 text-sm text-gray-500">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span>{agent.rating}</span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Users Table */}
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <CardTitle>All Users</CardTitle>
                <div className="flex gap-2">
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filter by category" />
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
                  <Select value={roleFilter} onValueChange={setRoleFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Filter by role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Roles</SelectItem>
                      <SelectItem value="seller">Sellers</SelectItem>
                      <SelectItem value="buyer">Buyers</SelectItem>
                      <SelectItem value="both">Both</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by name, email, location, or category..."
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
                    <TableHead>User</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Subscription</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Active Listings</TableHead>
                    <TableHead className="text-right">Total Earnings</TableHead>
                    <TableHead className="text-right">Total Spent</TableHead>
                    <TableHead>Join Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedUsers.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={11} className="text-center py-8 text-gray-500">
                        No users found
                      </TableCell>
                    </TableRow>
                  ) : (
                    paginatedUsers.map((user) => (
                      <TableRow
                        key={user.id}
                        className="cursor-pointer hover:bg-gray-50 transition-colors"
                        onClick={() => navigate(`/users/${user.id}`)}
                      >
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={user.avatar} alt={user.name} />
                              <AvatarFallback>{user.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{user.name}</p>
                              <p className="text-xs text-gray-500 font-mono">{user.id}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">{user.email}</TableCell>
                        <TableCell>
                          <Badge variant={getRoleBadgeVariant(user.role)}>
                            {user.role}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {user.subscription === "elite" ? (
                            <Badge className="bg-yellow-500 text-white gap-1">
                              <Trophy className="h-3 w-3" />
                              Elite
                            </Badge>
                          ) : user.subscription === "standard" ? (
                            <Badge className="bg-blue-500 text-white gap-1">
                              <Star className="h-3 w-3" />
                              Standard
                            </Badge>
                          ) : (
                            <span className="text-xs text-gray-400">Free</span>
                          )}
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">{user.primaryCategory || "N/A"}</TableCell>
                        <TableCell className="text-sm text-gray-600">{user.location}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-medium">{user.rating}</span>
                            <span className="text-xs text-gray-500">({user.totalReviews})</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <TrendingUp className="h-4 w-4 text-green-600" />
                            <span className="font-medium">{user.activeListings}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right font-medium text-green-600">
                          ₦{user.totalEarnings.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right font-medium text-blue-600">
                          ₦{user.totalSpent.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">
                          {new Date(user.joinDate).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
            {totalPages > 1 && (
              <div className="flex items-center justify-between pt-4 border-t mt-4">
                <p className="text-sm text-gray-500">
                  Showing {startIndex + 1} to {Math.min(endIndex, filteredUsers.length)} of {filteredUsers.length} users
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
          </CardContent>
        </Card>
      </main>
      </div>
    </div>
  );
}
