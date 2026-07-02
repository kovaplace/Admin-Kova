import React, { useState } from "react";
import { useParams, useNavigate } from "react-router";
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
import { Button } from "@/app/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";
import { toast } from "sonner";
import { Toaster } from "@/app/components/ui/sonner";
import {
  ArrowLeft,
  Star,
  DollarSign,
  Package,
  ShoppingCart,
  TrendingUp,
  MapPin,
  Mail,
  Calendar,
  ArrowRight,
  Flag,
  Eye,
  Trophy,
  Award,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar";
import {
  getUserById,
  getUserListings,
  getUserTransactionsAsSeller,
  getUserTransactionsAsBuyer,
  getUserReviewsReceived,
  getReportsByUser,
  getReportsAgainstUser,
  getReportsByReporter,
  getListingById,
  type Listing,
  type Transaction,
  type Review,
} from "@/app/data/mockData";

export function UserDetailsPage() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const itemsPerPage = 10;
  const [userSubscription, setUserSubscription] = useState<"standard" | "elite" | null>(null);

  const user = getUserById(userId || "");

  // Initialize subscription state
  React.useEffect(() => {
    if (user) {
      setUserSubscription(user.subscription || null);
    }
  }, [user]);

  const handleSubscriptionChange = (value: string) => {
    const newSubscription = value === "none" ? null : (value as "standard" | "elite");
    setUserSubscription(newSubscription);
    toast.success(`Subscription updated to ${value === "none" ? "Free" : value}`);
  };

  if (!user) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <LeftSidebar />
        <div className="flex-1 flex items-center justify-center">
          <Card className="max-w-md">
            <CardContent className="p-8 text-center">
              <h2 className="text-xl font-bold mb-2">User Not Found</h2>
              <p className="text-gray-500 mb-4">
                The user you're looking for doesn't exist.
              </p>
              <Button onClick={() => navigate("/users")}>Back to Users</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const listings = getUserListings(user.id);
  const transactionsAsSeller = getUserTransactionsAsSeller(user.id);
  const transactionsAsBuyer = getUserTransactionsAsBuyer(user.id);
  const allTransactions = [...transactionsAsSeller, ...transactionsAsBuyer].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const reviews = getUserReviewsReceived(user.id);
  const reportsAgainstUser = getReportsAgainstUser(user.id);
  const reportsByUser = getReportsByReporter(user.id);
  const allReports = getReportsByUser(user.id);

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

  const getListingStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "default";
      case "sold":
      case "rented":
        return "secondary";
      case "inactive":
        return "outline";
      default:
        return "default";
    }
  };

  return (
    <>
      <Toaster />
      <div className="flex min-h-screen bg-gray-50">
        <LeftSidebar />

      <div className="flex-1">
        {/* Header */}
        <header className="bg-white border-b border-gray-200">
          <div className="px-6 py-4">
            <Button
              variant="ghost"
              onClick={() => navigate("/users")}
              className="mb-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Users
            </Button>
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="text-2xl">{user.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
                  <div className="flex items-center gap-4 mt-1">
                    <div className="flex items-center gap-1">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{user.email}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{user.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600">
                        Joined {new Date(user.joinDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 mb-1">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="text-2xl font-bold">{user.rating}</span>
              </div>
              <p className="text-sm text-gray-500">{user.totalReviews} reviews</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        {/* Subscription Management */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-yellow-500" />
              Subscription Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <p className="text-sm text-gray-600 mb-2">Grant or change user subscription level</p>
                <div className="flex items-center gap-3">
                  {userSubscription === "elite" ? (
                    <Badge className="bg-yellow-500 text-white gap-1">
                      <Trophy className="h-3 w-3" />
                      Elite
                    </Badge>
                  ) : userSubscription === "standard" ? (
                    <Badge className="bg-blue-500 text-white gap-1">
                      <Star className="h-3 w-3" />
                      Standard
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="gap-1">
                      Free
                    </Badge>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Select value={userSubscription || "none"} onValueChange={handleSubscriptionChange}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Free (No Subscription)</SelectItem>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="elite">Elite</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Earnings
              </CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                ₦{user.totalEarnings.toLocaleString()}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                From {transactionsAsSeller.length} sales
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Spent
              </CardTitle>
              <ShoppingCart className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                ₦{user.totalSpent.toLocaleString()}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                From {transactionsAsBuyer.length} purchases
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Active Listings
              </CardTitle>
              <Package className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">
                {user.activeListings}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {listings.length} total listings
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                User Role
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold capitalize">{user.role}</div>
              <p className="text-xs text-gray-500 mt-1">Platform activity</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs for detailed information */}
        <Tabs defaultValue="listings" className="space-y-6">
          <TabsList>
            <TabsTrigger value="listings">
              Listings ({listings.length})
            </TabsTrigger>
            <TabsTrigger value="transactions">
              Transactions ({allTransactions.length})
            </TabsTrigger>
            <TabsTrigger value="reviews">
              Reviews ({reviews.length})
            </TabsTrigger>
            <TabsTrigger value="reports">
              <Flag className="h-4 w-4 mr-1" />
              Reports ({allReports.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="listings">
            <Card>
              <CardHeader>
                <CardTitle>User Listings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Listing ID</TableHead>
                        <TableHead>Title</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Views</TableHead>
                        <TableHead>Inquiries</TableHead>
                        <TableHead>Created</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {listings.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={10} className="text-center py-8 text-gray-500">
                            No listings found
                          </TableCell>
                        </TableRow>
                      ) : (
                        listings.map((listing) => (
                          <TableRow key={listing.id}>
                            <TableCell className="font-mono text-sm">
                              {listing.id}
                            </TableCell>
                            <TableCell className="font-medium">
                              {listing.title}
                            </TableCell>
                            <TableCell>{listing.category}</TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  listing.type === "product" ? "default" : "secondary"
                                }
                              >
                                {listing.type}
                              </Badge>
                            </TableCell>
                            <TableCell className="font-medium">
                              ₦{listing.price.toLocaleString()}
                            </TableCell>
                            <TableCell className="text-sm text-gray-600">
                              {listing.location}
                            </TableCell>
                            <TableCell>
                              <Badge variant={getListingStatusColor(listing.status)}>
                                {listing.status}
                              </Badge>
                            </TableCell>
                            <TableCell>{listing.views}</TableCell>
                            <TableCell>{listing.inquiries}</TableCell>
                            <TableCell className="text-sm text-gray-600">
                              {new Date(listing.createdDate).toLocaleDateString()}
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transactions">
            <Card>
              <CardHeader>
                <CardTitle>All Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Transaction ID</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Transacted With</TableHead>
                        <TableHead>Item</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Date & Time</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {allTransactions.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                            No transactions found
                          </TableCell>
                        </TableRow>
                      ) : (
                        allTransactions.map((transaction) => {
                          const isSeller = transaction.sellerId === user.id;
                          const listing = getListingById(transaction.listingId);
                          const otherPartyId = isSeller ? transaction.buyerId : transaction.sellerId;
                          const otherParty = getUserById(otherPartyId);

                          return (
                            <TableRow 
                              key={transaction.id}
                              className="cursor-pointer hover:bg-gray-50"
                              onClick={() => navigate(`/users/${otherPartyId}`)}
                            >
                              <TableCell className="font-mono text-sm">
                                {transaction.id}
                              </TableCell>
                              <TableCell>
                                <Badge variant={isSeller ? "default" : "secondary"}>
                                  {isSeller ? "Seller" : "Buyer"}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <div className="flex flex-col">
                                  <span className="font-medium">
                                    {otherParty?.name || "Unknown"}
                                  </span>
                                  <span className="text-xs text-gray-500">
                                    {isSeller ? "Buyer" : "Seller"}
                                  </span>
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="flex flex-col">
                                  <span className="font-medium">
                                    {listing?.title || "Unknown Item"}
                                  </span>
                                  <span className="text-xs text-gray-500">
                                    {listing?.category}
                                  </span>
                                </div>
                              </TableCell>
                              <TableCell className="font-medium">
                                <span
                                  className={
                                    isSeller ? "text-green-600" : "text-blue-600"
                                  }
                                >
                                  {isSeller ? "+" : "-"}$
                                  {transaction.amount.toLocaleString()}
                                </span>
                              </TableCell>
                              <TableCell className="text-sm text-gray-600">
                                {transaction.location}
                              </TableCell>
                              <TableCell>
                                <div className="flex flex-col">
                                  <span className="text-sm">{transaction.date}</span>
                                  <span className="text-xs text-gray-500">
                                    {transaction.time}
                                  </span>
                                </div>
                              </TableCell>
                              <TableCell>
                                <Badge variant={getStatusColor(transaction.status)}>
                                  {transaction.status}
                                </Badge>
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
          </TabsContent>

          <TabsContent value="reviews">
            <div className="space-y-4">
              {reviews.length === 0 ? (
                <Card>
                  <CardContent className="py-8 text-center text-gray-500">
                    No reviews yet
                  </CardContent>
                </Card>
              ) : (
                reviews.map((review) => {
                  const reviewer = getUserById(review.fromUserId);
                  return (
                    <Card key={review.id}>
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
                              {reviewer?.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-medium">{reviewer?.name}</p>
                              <p className="text-sm text-gray-500">
                                {new Date(review.date).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-700">{review.comment}</p>
                        <div className="mt-2 text-xs text-gray-500">
                          Transaction: {review.transactionId}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </div>
          </TabsContent>

          <TabsContent value="reports">
            <div className="space-y-4">
              {allReports.length === 0 ? (
                <Card>
                  <CardContent className="py-8 text-center text-gray-500">
                    No reports found
                  </CardContent>
                </Card>
              ) : (
                <>
                  {reportsAgainstUser.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold mb-3 text-red-600">
                        Reports Against This User ({reportsAgainstUser.length})
                      </h3>
                      <div className="space-y-3">
                        {reportsAgainstUser.map((report) => {
                          const reporter = getUserById(report.reporterId);
                          return (
                            <Card key={report.id} className="border-red-200">
                              <CardContent className="pt-6">
                                <div className="flex items-start justify-between mb-3">
                                  <div className="flex items-start gap-3">
                                    <div className="bg-red-100 p-2 rounded-lg">
                                      <Flag className="h-4 w-4 text-red-600" />
                                    </div>
                                    <div className="flex-1">
                                      <p className="font-semibold text-red-900">{report.reason}</p>
                                      <p className="text-sm text-gray-600 mt-1">
                                        Reported by {reporter?.name} on{" "}
                                        {new Date(report.date).toLocaleDateString()}
                                      </p>
                                      <p className="text-sm text-gray-700 mt-2">{report.description}</p>
                                    </div>
                                  </div>
                                  <Badge
                                    className={
                                      report.status === "pending"
                                        ? "bg-yellow-100 text-yellow-800"
                                        : report.status === "reviewed"
                                        ? "bg-blue-100 text-blue-800"
                                        : "bg-green-100 text-green-800"
                                    }
                                  >
                                    {report.status}
                                  </Badge>
                                </div>
                                <div className="flex justify-end mt-3">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => navigate(`/reports/${report.id}`)}
                                    className="gap-2"
                                  >
                                    <Eye className="h-4 w-4" />
                                    View Details
                                  </Button>
                                </div>
                              </CardContent>
                            </Card>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {reportsByUser.length > 0 && (
                    <div className="mt-6">
                      <h3 className="text-lg font-semibold mb-3 text-gray-700">
                        Reports Filed By This User ({reportsByUser.length})
                      </h3>
                      <div className="space-y-3">
                        {reportsByUser.map((report) => {
                          const reportedUser = getUserById(report.reportedUserId);
                          return (
                            <Card key={report.id}>
                              <CardContent className="pt-6">
                                <div className="flex items-start justify-between mb-3">
                                  <div className="flex items-start gap-3">
                                    <div className="bg-gray-100 p-2 rounded-lg">
                                      <Flag className="h-4 w-4 text-gray-600" />
                                    </div>
                                    <div className="flex-1">
                                      <p className="font-semibold">{report.reason}</p>
                                      <p className="text-sm text-gray-600 mt-1">
                                        Against {reportedUser?.name} on{" "}
                                        {new Date(report.date).toLocaleDateString()}
                                      </p>
                                      <p className="text-sm text-gray-700 mt-2">{report.description}</p>
                                    </div>
                                  </div>
                                  <Badge
                                    className={
                                      report.status === "pending"
                                        ? "bg-yellow-100 text-yellow-800"
                                        : report.status === "reviewed"
                                        ? "bg-blue-100 text-blue-800"
                                        : "bg-green-100 text-green-800"
                                    }
                                  >
                                    {report.status}
                                  </Badge>
                                </div>
                                <div className="flex justify-end mt-3">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => navigate(`/reports/${report.id}`)}
                                    className="gap-2"
                                  >
                                    <Eye className="h-4 w-4" />
                                    View Details
                                  </Button>
                                </div>
                              </CardContent>
                            </Card>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </main>
      </div>
    </div>
    </>
  );
}