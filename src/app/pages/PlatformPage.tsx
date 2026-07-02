import { LeftSidebar } from "@/app/components/LeftSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Progress } from "@/app/components/ui/progress";
import {
  Server,
  Database,
  HardDrive,
  Activity,
  CheckCircle,
  AlertTriangle,
  Cpu,
  MemoryStick,
  Network,
  Clock,
} from "lucide-react";

export function PlatformPage() {
  // Mock platform metrics
  const platformStatus = {
    overall: "healthy",
    uptime: "99.98%",
    lastIncident: "None in 30 days",
  };

  const storageMetrics = {
    total: 1000, // GB
    used: 652,
    database: 234,
    media: 318,
    logs: 100,
  };

  const performanceMetrics = {
    cpu: 42,
    memory: 68,
    responseTime: 124, // ms
    requestsPerSecond: 1247,
  };

  const serviceStatus = [
    { name: "API Server", status: "healthy", uptime: "100%", responseTime: "45ms" },
    { name: "Database", status: "healthy", uptime: "100%", responseTime: "12ms" },
    { name: "File Storage", status: "healthy", uptime: "100%", responseTime: "89ms" },
    { name: "Email Service", status: "healthy", uptime: "99.9%", responseTime: "234ms" },
    { name: "Payment Gateway", status: "healthy", uptime: "100%", responseTime: "156ms" },
    { name: "Search Engine", status: "warning", uptime: "98.2%", responseTime: "312ms" },
  ];

  const apiEndpoints = [
    { name: "User API", endpoint: "/api/v1/users", status: "healthy", responseTime: "23ms", lastChecked: "2 mins ago" },
    { name: "Listing API", endpoint: "/api/v1/listings", status: "healthy", responseTime: "31ms", lastChecked: "2 mins ago" },
    { name: "Transaction API", endpoint: "/api/v1/transactions", status: "healthy", responseTime: "18ms", lastChecked: "2 mins ago" },
    { name: "Reports API", endpoint: "/api/v1/reports", status: "healthy", responseTime: "27ms", lastChecked: "2 mins ago" },
    { name: "Auth API", endpoint: "/api/v1/auth", status: "healthy", responseTime: "15ms", lastChecked: "2 mins ago" },
    { name: "Payment API", endpoint: "/api/v1/payments", status: "healthy", responseTime: "156ms", lastChecked: "2 mins ago" },
    { name: "Search API", endpoint: "/api/v1/search", status: "warning", responseTime: "312ms", lastChecked: "2 mins ago" },
    { name: "Notification API", endpoint: "/api/v1/notifications", status: "healthy", responseTime: "45ms", lastChecked: "2 mins ago" },
  ];

  const storagePercentage = (storageMetrics.used / storageMetrics.total) * 100;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <LeftSidebar />

      <div className="flex-1">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Platform Performance</h1>
                <p className="text-sm text-gray-500 mt-1">
                  Monitor system health and performance metrics
                </p>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="text-sm font-medium text-green-600">All Systems Operational</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6">
          {/* Platform Status Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Platform Status
                </CardTitle>
                <Activity className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600 capitalize">
                  {platformStatus.overall}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {platformStatus.lastIncident}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Uptime
                </CardTitle>
                <Clock className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">
                  {platformStatus.uptime}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Last 30 days
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Requests/sec
                </CardTitle>
                <Network className="h-4 w-4 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">
                  {performanceMetrics.requestsPerSecond.toLocaleString()}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Avg response: {performanceMetrics.responseTime}ms
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Storage Metrics */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HardDrive className="h-5 w-5" />
                Storage Usage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">
                      {storageMetrics.used}GB / {storageMetrics.total}GB Used
                    </span>
                    <span className="text-sm text-gray-500">
                      {(storageMetrics.total - storageMetrics.used)}GB Available
                    </span>
                  </div>
                  <Progress value={storagePercentage} className="h-2" />
                  <p className="text-xs text-gray-500 mt-1">
                    {storagePercentage.toFixed(1)}% of total storage used
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Database className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium">Database</span>
                    </div>
                    <p className="text-2xl font-bold text-blue-600">{storageMetrics.database}GB</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <HardDrive className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium">Media Files</span>
                    </div>
                    <p className="text-2xl font-bold text-green-600">{storageMetrics.media}GB</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Server className="h-4 w-4 text-purple-600" />
                      <span className="text-sm font-medium">Logs</span>
                    </div>
                    <p className="text-2xl font-bold text-purple-600">{storageMetrics.logs}GB</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cpu className="h-5 w-5" />
                  CPU Usage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold">{performanceMetrics.cpu}%</span>
                    <Badge variant={performanceMetrics.cpu < 70 ? "default" : "destructive"}>
                      {performanceMetrics.cpu < 70 ? "Normal" : "High"}
                    </Badge>
                  </div>
                  <Progress value={performanceMetrics.cpu} className="h-2" />
                  <p className="text-xs text-gray-500">
                    Average over last 5 minutes
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MemoryStick className="h-5 w-5" />
                  Memory Usage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold">{performanceMetrics.memory}%</span>
                    <Badge variant={performanceMetrics.memory < 80 ? "default" : "destructive"}>
                      {performanceMetrics.memory < 80 ? "Normal" : "High"}
                    </Badge>
                  </div>
                  <Progress value={performanceMetrics.memory} className="h-2" />
                  <p className="text-xs text-gray-500">
                    Average over last 5 minutes
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Service Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Server className="h-5 w-5" />
                Service Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {serviceStatus.map((service) => (
                  <div
                    key={service.name}
                    className="flex items-center justify-between p-3 rounded-lg border hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {service.status === "healthy" ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-yellow-600" />
                      )}
                      <div>
                        <p className="font-medium">{service.name}</p>
                        <p className="text-xs text-gray-500">Response Time: {service.responseTime}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-medium">{service.uptime}</p>
                        <p className="text-xs text-gray-500">Uptime</p>
                      </div>
                      <Badge variant={service.status === "healthy" ? "default" : "secondary"}>
                        {service.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* API Endpoints Health */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Network className="h-5 w-5" />
                API Endpoints Health
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {apiEndpoints.map((api) => (
                  <div
                    key={api.endpoint}
                    className="flex items-center justify-between p-4 rounded-lg border hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      {api.status === "healthy" ? (
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        </div>
                      ) : (
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-yellow-100">
                          <AlertTriangle className="h-4 w-4 text-yellow-600" />
                        </div>
                      )}
                      <div className="flex-1">
                        <p className="font-medium">{api.name}</p>
                        <p className="text-sm text-gray-500 font-mono">{api.endpoint}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-medium">{api.responseTime}</p>
                        <p className="text-xs text-gray-500">Response Time</p>
                      </div>
                      <div className="text-right min-w-[80px]">
                        <p className="text-xs text-gray-500">{api.lastChecked}</p>
                      </div>
                      <Badge variant={api.status === "healthy" ? "default" : "secondary"}>
                        {api.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
