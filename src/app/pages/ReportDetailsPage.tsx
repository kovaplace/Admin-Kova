import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { LeftSidebar } from "@/app/components/LeftSidebar";
import {
  getReportById,
  getUserById,
  getUserListings,
  getUserTransactionsAsBuyer,
  getUserTransactionsAsSeller,
  getListingById,
  transactions,
} from "@/app/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar";
import { Separator } from "@/app/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";
import {
  Flag,
  ArrowLeft,
  ArrowRight,
  ShieldBan,
  Lock,
  MapPin,
  Mail,
  Calendar,
  Star,
  DollarSign,
  Package,
  UserX,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/app/components/ui/alert-dialog";
import { toast } from "sonner";
import { Toaster } from "@/app/components/ui/sonner";

export function ReportDetailsPage() {
  const { reportId } = useParams();
  const navigate = useNavigate();
  const [suspendedUsers, setSuspendedUsers] = useState<string[]>([]);
  const [blockedUsers, setBlockedUsers] = useState<string[]>([]);

  const report = getReportById(reportId || "");
  const [reportStatus, setReportStatus] = useState(report?.status || "pending");

  const handleStatusChange = (value: string) => {
    setReportStatus(value as "pending" | "reviewed" | "resolved");
    toast.success(`Report status updated to ${value}`);
  };

  const reporter = getUserById(report?.reporterId || "");
  const reported = getUserById(report?.reportedUserId || "");

  const reportedListings = getUserListings(report?.reportedUserId || "");
  const reporterListings = getUserListings(report?.reporterId || "");

  // Get all transactions between the two users
  const transactionsBetween = transactions.filter(
    (txn) =>
      (txn.buyerId === report?.reporterId &&
        txn.sellerId === report?.reportedUserId) ||
      (txn.buyerId === report?.reportedUserId &&
        txn.sellerId === report?.reporterId)
  );

  if (!report || !reporter || !reported) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <LeftSidebar />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500">Report not found</p>
        </div>
      </div>
    );
  }

  const handleSuspend = (userId: string, userName: string) => {
    if (suspendedUsers.includes(userId)) {
      setSuspendedUsers(suspendedUsers.filter((id) => id !== userId));
      toast.success(`${userName} has been unsuspended`);
    } else {
      setSuspendedUsers([...suspendedUsers, userId]);
      toast.success(`${userName} has been suspended`);
    }
  };

  const handleBlock = (userId: string, userName: string) => {
    if (blockedUsers.includes(userId)) {
      setBlockedUsers(blockedUsers.filter((id) => id !== userId));
      toast.success(`${userName} has been unblocked`);
    } else {
      setBlockedUsers([...blockedUsers, userId]);
      toast.success(`${userName} has been blocked`);
    }
  };

  const UserProfileCard = ({ user }: { user: typeof reporter }) => {
    const isSuspended = suspendedUsers.includes(user.id);
    const isBlocked = blockedUsers.includes(user.id);

    return (
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarFallback className="text-xl">
                  {user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle>{user.name}</CardTitle>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline">{user.role}</Badge>
                  {isSuspended && (
                    <Badge className="bg-yellow-100 text-yellow-800">
                      Suspended
                    </Badge>
                  )}
                  {isBlocked && (
                    <Badge className="bg-red-100 text-red-800">Blocked</Badge>
                  )}
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant={isSuspended ? "default" : "outline"}
                    size="sm"
                    className="gap-2"
                  >
                    <ShieldBan className="h-4 w-4" />
                    {isSuspended ? "Unsuspend" : "Suspend"}
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>
                      {isSuspended ? "Unsuspend" : "Suspend"} User Account?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      {isSuspended
                        ? `This will lift the suspension on ${user.name}'s account and they will be able to access the platform again.`
                        : `This will temporarily suspend ${user.name}'s account. They won't be able to access the platform until you lift the suspension.`}
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => handleSuspend(user.id, user.name)}
                    >
                      {isSuspended ? "Unsuspend" : "Suspend"} Account
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant={isBlocked ? "default" : "destructive"}
                    size="sm"
                    className="gap-2"
                  >
                    <Lock className="h-4 w-4" />
                    {isBlocked ? "Unblock" : "Block"}
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>
                      {isBlocked ? "Unblock" : "Block"} User Account?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      {isBlocked
                        ? `This will unblock ${user.name}'s account and they will be able to access the platform again.`
                        : `This will block ${user.name}'s account. They will not be able to access the platform.`}
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      className={isBlocked ? "" : "bg-red-600 hover:bg-red-700"}
                      onClick={() => handleBlock(user.id, user.name)}
                    >
                      {isBlocked ? "Unblock" : "Block"} Account
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2 text-sm">
              <Mail className="h-4 w-4 text-gray-500" />
              <span className="text-gray-700">{user.email}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-gray-500" />
              <span className="text-gray-700">{user.location}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-gray-500" />
              <span className="text-gray-700">
                Joined {new Date(user.joinDate).toLocaleDateString()}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Star className="h-4 w-4 text-gray-500" />
              <span className="text-gray-700">
                {user.rating} ({user.totalReviews} reviews)
              </span>
            </div>
          </div>

          <Separator className="my-4" />

          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-500">Total Earnings</p>
              <p className="text-xl font-bold text-green-600">
                ₦{user.totalEarnings.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Spent</p>
              <p className="text-xl font-bold text-blue-600">
                ₦{user.totalSpent.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Active Listings</p>
              <p className="text-xl font-bold">{user.activeListings}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <>
      <Toaster />
      <div className="flex min-h-screen bg-gray-50">
        <LeftSidebar />

      <div className="flex-1">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="px-6 py-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate("/reports")}
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-gray-900">
                  Report Details
                </h1>
                <p className="text-sm text-gray-500 mt-1">{report.id}</p>
              </div>
              <div className="flex items-center gap-3">
                <Select value={reportStatus} onValueChange={handleStatusChange}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="reviewed">Reviewed</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
                <Badge
                  className={
                    reportStatus === "pending"
                      ? "bg-yellow-100 text-yellow-800"
                      : reportStatus === "reviewed"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-green-100 text-green-800"
                  }
                >
                  {reportStatus}
                </Badge>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6">
          {/* Report Information */}
          <Card>
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="bg-red-100 p-3 rounded-lg">
                  <Flag className="h-6 w-6 text-red-600" />
                </div>
                <div className="flex-1">
                  <CardTitle>{report.reason}</CardTitle>
                  <p className="text-sm text-gray-500 mt-1">
                    Reported on {new Date(report.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{report.description}</p>
              {report.relatedTransactionId && (() => {
                const relatedTxn = transactions.find(t => t.id === report.relatedTransactionId);
                const txnListing = relatedTxn ? getListingById(relatedTxn.listingId) : null;
                const txnBuyer = relatedTxn ? getUserById(relatedTxn.buyerId) : null;
                const txnSeller = relatedTxn ? getUserById(relatedTxn.sellerId) : null;

                return (
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <p className="text-sm font-semibold text-gray-700 mb-3">
                      Related Transaction Details
                    </p>
                    {relatedTxn && (
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-gray-500">Transaction ID:</span>
                          <span className="ml-2 font-mono">{relatedTxn.id}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Amount:</span>
                          <span className="ml-2 font-semibold text-green-600">
                            ₦{relatedTxn.amount.toLocaleString()}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-500">Item:</span>
                          <span className="ml-2">{txnListing?.title}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Type:</span>
                          <span className="ml-2 capitalize">{txnListing?.type}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Buyer:</span>
                          <span className="ml-2">{txnBuyer?.name}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Seller:</span>
                          <span className="ml-2">{txnSeller?.name}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Date:</span>
                          <span className="ml-2">{relatedTxn.date} at {relatedTxn.time}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Location:</span>
                          <span className="ml-2">{relatedTxn.location}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </CardContent>
          </Card>

          {/* User Profiles */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div>
              <h2 className="text-lg font-semibold mb-3">Reporter</h2>
              <UserProfileCard user={reporter} />
            </div>
            <div>
              <h2 className="text-lg font-semibold mb-3">Reported User</h2>
              <UserProfileCard user={reported} />
            </div>
          </div>

          {/* Detailed Information Tabs */}
          <Card>
            <CardContent className="pt-6">
              <Tabs defaultValue="transactions">
                <TabsList>
                  <TabsTrigger value="transactions">
                    Transaction History
                  </TabsTrigger>
                  <TabsTrigger value="reporter-listings">
                    Reporter's Listings
                  </TabsTrigger>
                  <TabsTrigger value="reported-listings">
                    Reported User's Listings
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="transactions" className="space-y-4">
                  <h3 className="font-semibold">
                    Transactions Between {reporter.name} and {reported.name}
                  </h3>
                  {transactionsBetween.length === 0 ? (
                    <p className="text-gray-500 text-sm">
                      No transactions found between these users.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {transactionsBetween.map((txn) => {
                        const listing = getListingById(txn.listingId);
                        const buyer = getUserById(txn.buyerId);
                        const seller = getUserById(txn.sellerId);

                        return (
                          <div
                            key={txn.id}
                            className="p-5 border rounded-lg hover:bg-gray-50 transition-all"
                          >
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <p className="font-semibold text-lg">{listing?.title}</p>
                                  <Badge variant="outline" className="capitalize">
                                    {listing?.type}
                                  </Badge>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                  <span className="font-medium">{buyer?.name}</span>
                                  <ArrowRight className="h-3 w-3" />
                                  <span className="font-medium">{seller?.name}</span>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="font-bold text-xl text-green-600">
                                  ₦{txn.amount.toLocaleString()}
                                </p>
                                <Badge
                                  className={
                                    txn.status === "completed"
                                      ? "bg-green-100 text-green-800"
                                      : "bg-yellow-100 text-yellow-800"
                                  }
                                >
                                  {txn.status}
                                </Badge>
                              </div>
                            </div>

                            <Separator className="my-3" />

                            <div className="grid grid-cols-2 gap-3 text-sm">
                              <div>
                                <span className="text-gray-500">Transaction ID:</span>
                                <span className="ml-2 font-mono">{txn.id}</span>
                              </div>
                              <div>
                                <span className="text-gray-500">Category:</span>
                                <span className="ml-2">{listing?.category}</span>
                              </div>
                              <div>
                                <span className="text-gray-500">Date & Time:</span>
                                <span className="ml-2">{txn.date} at {txn.time}</span>
                              </div>
                              <div>
                                <span className="text-gray-500">Location:</span>
                                <span className="ml-2">{txn.location}</span>
                              </div>
                              <div>
                                <span className="text-gray-500">Buyer Email:</span>
                                <span className="ml-2 text-xs">{buyer?.email}</span>
                              </div>
                              <div>
                                <span className="text-gray-500">Seller Email:</span>
                                <span className="ml-2 text-xs">{seller?.email}</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="reporter-listings" className="space-y-4">
                  <h3 className="font-semibold">
                    {reporter.name}'s Active Listings
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {reporterListings.map((listing) => (
                      <div key={listing.id} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-medium">{listing.title}</p>
                            <p className="text-sm text-gray-600">
                              {listing.category}
                            </p>
                          </div>
                          <Badge
                            className={
                              listing.status === "active"
                                ? "bg-green-100 text-green-800"
                                : "bg-gray-100 text-gray-800"
                            }
                          >
                            {listing.status}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <p className="text-lg font-bold">
                            ₦{listing.price.toLocaleString()}
                          </p>
                          <div className="text-sm text-gray-500">
                            {listing.views} views
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="reported-listings" className="space-y-4">
                  <h3 className="font-semibold">
                    {reported.name}'s Active Listings
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {reportedListings.map((listing) => (
                      <div key={listing.id} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-medium">{listing.title}</p>
                            <p className="text-sm text-gray-600">
                              {listing.category}
                            </p>
                          </div>
                          <Badge
                            className={
                              listing.status === "active"
                                ? "bg-green-100 text-green-800"
                                : "bg-gray-100 text-gray-800"
                            }
                          >
                            {listing.status}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <p className="text-lg font-bold">
                            ₦{listing.price.toLocaleString()}
                          </p>
                          <div className="text-sm text-gray-500">
                            {listing.views} views
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
    </>
  );
}
