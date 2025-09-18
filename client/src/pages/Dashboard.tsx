import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Activity, Users, ShoppingCart, DollarSign, Clock, TrendingUp, Bot } from "lucide-react";
import type { DashboardStats } from "@/lib/types";

export default function Dashboard() {
  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ['/api/dashboard-stats'],
  });

  // Mock chart data - in a real app, this would come from API
  const ordersChartData = [
    { month: 'Jan', orders: 65 },
    { month: 'Feb', orders: 78 },
    { month: 'Mar', orders: 90 },
    { month: 'Apr', orders: 81 },
    { month: 'May', orders: 95 },
    { month: 'Jun', orders: 89 },
  ];

  const revenueChartData = [
    { service: 'Lab Tests', revenue: 850000 },
    { service: 'Consultations', revenue: 1200000 },
    { service: 'Pharmacy', revenue: 450000 },
    { service: 'Homecare', revenue: 300000 },
  ];

  const requestsChartData = [
    { name: 'Lab Tests', value: 45, color: '#2dd4bf' },
    { name: 'Doctor Visits', value: 28, color: '#8b5cf6' },
    { name: 'Pharmacy', value: 15, color: '#f59e0b' },
    { name: 'Homecare', value: 12, color: '#ef4444' },
  ];

  const formatCurrency = (value: number) => {
    if (value >= 1000000) {
      return `₨${(value / 1000000).toFixed(1)}M`;
    }
    if (value >= 1000) {
      return `₨${(value / 1000).toFixed(1)}K`;
    }
    return `₨${value}`;
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {[...Array(5)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-12 bg-muted rounded mb-4"></div>
              <div className="h-8 bg-muted rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card data-testid="card-active-doctors">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Active Doctors</p>
                <p className="text-2xl font-bold text-foreground" data-testid="text-active-doctors">
                  {stats?.activeDoctors || 247}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Activity className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
              <span className="text-green-600">+12%</span>
              <span className="text-muted-foreground ml-2">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-total-customers">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total Customers</p>
                <p className="text-2xl font-bold text-foreground" data-testid="text-total-customers">
                  {stats?.totalCustomers || 12547}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
              <span className="text-green-600">+8%</span>
              <span className="text-muted-foreground ml-2">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-orders-today">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Orders Today</p>
                <p className="text-2xl font-bold text-foreground" data-testid="text-orders-today">
                  {stats?.ordersToday || 89}
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <ShoppingCart className="h-6 w-6 text-orange-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
              <span className="text-green-600">+15%</span>
              <span className="text-muted-foreground ml-2">from yesterday</span>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-revenue">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Revenue</p>
                <p className="text-2xl font-bold text-foreground" data-testid="text-revenue">
                  {formatCurrency(stats?.revenue || 2400000)}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
              <span className="text-green-600">+22%</span>
              <span className="text-muted-foreground ml-2">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-pending-requests">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Pending Requests</p>
                <p className="text-2xl font-bold text-foreground" data-testid="text-pending-requests">
                  {stats?.pendingRequests || 43}
                </p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <Clock className="h-6 w-6 text-red-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-red-600 mr-1" />
              <span className="text-red-600">+3</span>
              <span className="text-muted-foreground ml-2">from yesterday</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card data-testid="card-orders-chart">
          <CardHeader>
            <CardTitle>Orders Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={ordersChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="orders" stroke="#8b5cf6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card data-testid="card-revenue-chart">
          <CardHeader>
            <CardTitle>Revenue Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="service" />
                <YAxis />
                <Tooltip formatter={(value) => [formatCurrency(Number(value)), 'Revenue']} />
                <Bar dataKey="revenue" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card data-testid="card-requests-chart">
          <CardHeader>
            <CardTitle>Requests by Type</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={requestsChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {requestsChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2" data-testid="card-ai-suggestions">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Bot className="h-5 w-5 text-primary mr-2" />
              AI Suggestions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border-l-4 border-blue-400">
                <p className="text-sm font-medium text-blue-800 dark:text-blue-400">High order cancellations detected</p>
                <p className="text-xs text-blue-600 dark:text-blue-500 mt-1">
                  Order cancellations in Karachi increased by 23% this week. Consider investigating service quality issues.
                </p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border-l-4 border-green-400">
                <p className="text-sm font-medium text-green-800 dark:text-green-400">Peak demand hours identified</p>
                <p className="text-xs text-green-600 dark:text-green-500 mt-1">
                  Highest appointment bookings occur between 2-4 PM. Consider incentivizing off-peak appointments.
                </p>
              </div>
              <div className="p-4 bg-orange-50 dark:bg-orange-950/20 rounded-lg border-l-4 border-orange-400">
                <p className="text-sm font-medium text-orange-800 dark:text-orange-400">Inventory alert</p>
                <p className="text-xs text-orange-600 dark:text-orange-500 mt-1">
                  Panadol stock running low across 3 pharmacy locations. Reorder recommended within 48 hours.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
