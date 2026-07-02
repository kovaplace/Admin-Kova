import { useState } from "react";
import { LeftSidebar } from "@/app/components/LeftSidebar";
import { MetricCard } from "@/app/components/MetricCard";
import { FilterableRevenueChart } from "@/app/components/FilterableRevenueChart";
import { FilterableCategoryChart } from "@/app/components/FilterableCategoryChart";
import { FilterableUserGrowthChart } from "@/app/components/FilterableUserGrowthChart";
import { BestProductsTable } from "@/app/components/BestProductsTable";
import { EnhancedTransactions } from "@/app/components/EnhancedTransactions";
import { ListingStats } from "@/app/components/ListingStats";
import {
  Users,
  DollarSign,
  Package,
  TrendingUp,
  ShoppingCart,
  Home,
  Activity,
  BarChart3,
  Trophy,
  Star,
  UserCheck,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { users } from "@/app/data/mockData";

// Mock data for the dashboard
const bestProducts = [
  {
    id: 1,
    name: "iPhone 15 Pro Max",
    category: "Electronics",
    sales: 342,
    revenue: 410400,
    type: "product" as const,
  },
  {
    id: 2,
    name: "2-Bedroom Downtown Property",
    category: "Real Estate",
    sales: 128,
    revenue: 384000,
    type: "apartment" as const,
  },
  {
    id: 3,
    name: "Modern Sofa Set",
    category: "Furniture",
    sales: 256,
    revenue: 128000,
    type: "product" as const,
  },
  {
    id: 4,
    name: "Luxury Penthouse Suite",
    category: "Real Estate",
    sales: 45,
    revenue: 225000,
    type: "apartment" as const,
  },
  {
    id: 5,
    name: "Gaming Laptop",
    category: "Electronics",
    sales: 189,
    revenue: 170100,
    type: "product" as const,
  },
  {
    id: 6,
    name: "Studio Property Near Campus",
    category: "Real Estate",
    sales: 234,
    revenue: 163800,
    type: "apartment" as const,
  },
];

const listingStatsData = [
  { name: "Products", value: 2456 },
  { name: "Properties", value: 1234 },
];

export function DashboardPage() {
  const [selectedTab, setSelectedTab] = useState("overview");

  // Calculate subscription statistics
  const eliteUsers = users.filter(u => u.subscription === "elite").length;
  const standardUsers = users.filter(u => u.subscription === "standard").length;
  const freeUsers = users.filter(u => !u.subscription || u.subscription === null).length;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <LeftSidebar />

      <div className="flex-1">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Dashboard
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                  Track your platform's performance and metrics
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Last updated</p>
                <p className="text-sm font-medium">April 12, 2026</p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="products" className="gap-2">
              <Package className="h-4 w-4" />
              Products
            </TabsTrigger>
            <TabsTrigger value="properties" className="gap-2">
              <Home className="h-4 w-4" />
              Properties
            </TabsTrigger>
            <TabsTrigger value="transactions" className="gap-2">
              <Activity className="h-4 w-4" />
              Transactions
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="Total Users"
                value="4,250"
                change="+18.2% from last month"
                changeType="positive"
                icon={Users}
                description="Active platform users"
              />
              <MetricCard
                title="Total Revenue"
                value="₦134,000"
                change="+12.5% from last month"
                changeType="positive"
                icon={DollarSign}
                description="Revenue this month"
              />
              <MetricCard
                title="Active Listings"
                value="3,690"
                change="+8.3% from last month"
                changeType="positive"
                icon={Package}
                description="Products & Propertys"
              />
              <MetricCard
                title="Total Transactions"
                value="1,847"
                change="+23.1% from last month"
                changeType="positive"
                icon={TrendingUp}
                description="Completed this month"
              />
            </div>

            {/* Additional Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="Product Sales"
                value="₦72,000"
                change="+15.3% from last month"
                changeType="positive"
                icon={ShoppingCart}
              />
              <MetricCard
                title="Property Bookings"
                value="₦62,000"
                change="+9.8% from last month"
                changeType="positive"
                icon={Home}
              />
              <MetricCard
                title="Avg. Order Value"
                value="₦156"
                change="+5.2% from last month"
                changeType="positive"
                icon={DollarSign}
              />
              <MetricCard
                title="Conversion Rate"
                value="3.8%"
                change="+0.4% from last month"
                changeType="positive"
                icon={TrendingUp}
              />
            </div>

            {/* Subscription Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <MetricCard
                title="Elite Subscribers"
                value={eliteUsers.toString()}
                change={`₦{((eliteUsers / users.length) * 100).toFixed(1)}% of users`}
                changeType="positive"
                icon={Trophy}
                description="Premium tier members"
              />
              <MetricCard
                title="Standard Subscribers"
                value={standardUsers.toString()}
                change={`₦{((standardUsers / users.length) * 100).toFixed(1)}% of users`}
                changeType="positive"
                icon={Star}
                description="Standard tier members"
              />
              <MetricCard
                title="Free Users"
                value={freeUsers.toString()}
                change={`₦{((freeUsers / users.length) * 100).toFixed(1)}% of users`}
                changeType="neutral"
                icon={UserCheck}
                description="No subscription"
              />
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <FilterableRevenueChart />
              <FilterableUserGrowthChart />
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <FilterableCategoryChart />
              <ListingStats data={listingStatsData} />
            </div>

            {/* Tables */}
            <BestProductsTable products={bestProducts} />
            <EnhancedTransactions />
          </TabsContent>

          <TabsContent value="products" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="Total Products"
                value="2,456"
                change="+12.3% from last month"
                changeType="positive"
                icon={Package}
              />
              <MetricCard
                title="Product Revenue"
                value="₦72,000"
                change="+15.3% from last month"
                changeType="positive"
                icon={DollarSign}
              />
              <MetricCard
                title="Products Sold"
                value="1,124"
                change="+18.7% from last month"
                changeType="positive"
                icon={ShoppingCart}
              />
              <MetricCard
                title="Avg. Product Price"
                value="₦64"
                change="+2.1% from last month"
                changeType="positive"
                icon={TrendingUp}
              />
            </div>

            <FilterableCategoryChart />

            <BestProductsTable
              products={bestProducts.filter((p) => p.type === "product")}
            />
          </TabsContent>

          <TabsContent value="properties" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="Total Propertys"
                value="1,234"
                change="+6.8% from last month"
                changeType="positive"
                icon={Home}
              />
              <MetricCard
                title="Property Revenue"
                value="₦62,000"
                change="+9.8% from last month"
                changeType="positive"
                icon={DollarSign}
              />
              <MetricCard
                title="Bookings"
                value="723"
                change="+14.2% from last month"
                changeType="positive"
                icon={TrendingUp}
              />
              <MetricCard
                title="Avg. Monthly Rent"
                value="₦2,650"
                change="+3.5% from last month"
                changeType="positive"
                icon={DollarSign}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <FilterableCategoryChart />
              <ListingStats
                data={[
                  { name: "Studio", value: 345 },
                  { name: "1-Bedroom", value: 456 },
                  { name: "2-Bedroom", value: 298 },
                  { name: "3+ Bedroom", value: 135 },
                ]}
              />
            </div>

            <BestProductsTable
              products={bestProducts.filter((p) => p.type === "property")}
            />
          </TabsContent>

          <TabsContent value="transactions" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="Total Transactions"
                value="1,847"
                change="+23.1% from last month"
                changeType="positive"
                icon={Activity}
              />
              <MetricCard
                title="Completed"
                value="1,623"
                change="87.9% success rate"
                changeType="positive"
                icon={TrendingUp}
              />
              <MetricCard
                title="Pending"
                value="186"
                change="10.1% of total"
                changeType="neutral"
                icon={Activity}
              />
              <MetricCard
                title="Cancelled"
                value="38"
                change="2.0% of total"
                changeType="negative"
                icon={Activity}
              />
            </div>

            <EnhancedTransactions />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <FilterableRevenueChart />
              <FilterableCategoryChart />
            </div>
          </TabsContent>
        </Tabs>
      </main>
      </div>
    </div>
  );
}
