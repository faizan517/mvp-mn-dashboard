import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Filter, Plus } from "lucide-react";
import StatusBadge from "@/components/ui/StatusBadge";
import OrderDetailModal from "@/components/modals/OrderDetailModal";
import type { Order, OrderItem } from "@shared/schema";

export default function Orders() {
  const [searchQuery, setSearchQuery] = useState("");
  const [cityFilter, setCityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [serviceFilter, setServiceFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<Order & { items?: OrderItem[] } | undefined>();
  const [modalOpen, setModalOpen] = useState(false);

  const { data: orders = [], isLoading } = useQuery<Order[]>({
    queryKey: ['/api/orders'],
  });

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customerName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCity = cityFilter === "all" || order.city.toLowerCase() === cityFilter.toLowerCase();
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    const matchesService = serviceFilter === "all" || order.serviceType.toLowerCase().includes(serviceFilter.toLowerCase());
    
    return matchesSearch && matchesCity && matchesStatus && matchesService;
  });

  const formatDate = (date: Date | string) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(date));
  };

  const formatCurrency = (amount: string) => {
    return `₨ ${parseFloat(amount).toLocaleString()}`;
  };

  const handleViewOrder = async (order: Order) => {
    // Fetch order details including items
    try {
      const response = await fetch(`/api/orders/${order.id}`);
      if (response.ok) {
        const orderWithItems = await response.json();
        setSelectedOrder(orderWithItems);
        setModalOpen(true);
      }
    } catch (error) {
      console.error('Failed to fetch order details:', error);
      // Fallback to basic order without items
      setSelectedOrder(order);
      setModalOpen(true);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-1/3 mb-2"></div>
          <div className="h-4 bg-muted rounded w-1/2"></div>
        </div>
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-12 bg-muted rounded animate-pulse"></div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-foreground" data-testid="text-page-header">
            Order Management
          </h2>
          <p className="text-muted-foreground">Track and manage customer orders and appointments</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="secondary" data-testid="button-advanced-filter">
            <Filter className="h-4 w-4 mr-2" />
            Advanced Filter
          </Button>
          <Button data-testid="button-new-order">
            <Plus className="h-4 w-4 mr-2" />
            New Order
          </Button>
        </div>
      </div>

      <Card>
        {/* Filters */}
        <div className="p-6 border-b border-border">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <Input
              type="text"
              placeholder="Search orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="input-search-orders"
            />
            <Select value={cityFilter} onValueChange={setCityFilter}>
              <SelectTrigger data-testid="select-city-filter">
                <SelectValue placeholder="All Cities" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cities</SelectItem>
                <SelectItem value="karachi">Karachi</SelectItem>
                <SelectItem value="lahore">Lahore</SelectItem>
                <SelectItem value="islamabad">Islamabad</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger data-testid="select-status-filter">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={serviceFilter} onValueChange={setServiceFilter}>
              <SelectTrigger data-testid="select-service-filter">
                <SelectValue placeholder="All Services" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Services</SelectItem>
                <SelectItem value="lab">Lab Test</SelectItem>
                <SelectItem value="doctor">Doctor Visit</SelectItem>
                <SelectItem value="pharmacy">Pharmacy</SelectItem>
                <SelectItem value="homecare">Homecare</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="secondary" data-testid="button-clear-filters">
              Clear Filters
            </Button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted">
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => (
                <TableRow key={order.id} className="hover:bg-muted/50" data-testid={`row-order-${order.id}`}>
                  <TableCell className="font-medium" data-testid={`text-order-number-${order.id}`}>
                    #{order.orderNumber}
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium" data-testid={`text-customer-name-${order.id}`}>
                        {order.customerName}
                      </div>
                      <div className="text-sm text-muted-foreground" data-testid={`text-customer-phone-${order.id}`}>
                        {order.customerPhone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell data-testid={`text-service-${order.id}`}>
                    {order.serviceType}
                  </TableCell>
                  <TableCell data-testid={`text-date-${order.id}`}>
                    {formatDate(order.createdAt!)}
                  </TableCell>
                  <TableCell className="font-medium" data-testid={`text-amount-${order.id}`}>
                    {formatCurrency(order.amount)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={order.status}>
                      {order.status}
                    </StatusBadge>
                  </TableCell>
                  <TableCell>
                    <Button
                      className="bg-primary hover:bg-primary/90"
                      size="sm"
                      onClick={() => handleViewOrder(order)}
                      data-testid={`button-view-details-${order.id}`}
                    >
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-border flex items-center justify-between">
          <span className="text-sm text-muted-foreground" data-testid="text-pagination-info">
            Showing {filteredOrders.length} of {orders.length} entries
          </span>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" disabled data-testid="button-previous">
              Previous
            </Button>
            <Button variant="default" size="sm" data-testid="button-page-1">
              1
            </Button>
            <Button variant="outline" size="sm" data-testid="button-page-2">
              2
            </Button>
            <Button variant="outline" size="sm" data-testid="button-page-3">
              3
            </Button>
            <Button variant="outline" size="sm" data-testid="button-next">
              Next
            </Button>
          </div>
        </div>
      </Card>

      {/* Order Detail Modal */}
      <OrderDetailModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        order={selectedOrder}
      />
    </div>
  );
}
