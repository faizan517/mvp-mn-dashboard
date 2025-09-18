import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Upload, Edit, AlertTriangle, ShoppingCart, PlusCircle, FileText } from "lucide-react";
import StatusBadge from "@/components/ui/StatusBadge";
import { queryClient } from "@/lib/queryClient";
import type { Pharmacy, PharmacyRequest } from "@shared/schema";

export default function PharmacyPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState("all");

  const { data: pharmacyItems = [], isLoading: itemsLoading } = useQuery<Pharmacy[]>({
    queryKey: ['/api/pharmacy'],
  });

  const { data: pharmacyRequests = [], isLoading: requestsLoading } = useQuery<PharmacyRequest[]>({
    queryKey: ['/api/pharmacy-requests'],
  });

  const updateRequestMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const response = await fetch(`/api/pharmacy-requests/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error('Failed to update request');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/pharmacy-requests'] });
    },
  });

  const filteredItems = pharmacyItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description?.toLowerCase().includes(searchQuery.toLowerCase()) || false;
    const matchesCategory = categoryFilter === "all" || item.category.toLowerCase() === categoryFilter.toLowerCase();
    const matchesStock = stockFilter === "all" || item.status === stockFilter;
    
    return matchesSearch && matchesCategory && matchesStock;
  });

  const pendingRequests = pharmacyRequests.filter(request => 
    request.status === 'pending' || request.status === 'out_of_stock'
  );

  const formatCurrency = (amount: string | number) => {
    return `₨ ${parseFloat(amount.toString()).toLocaleString()}`;
  };

  const getStockStatus = (stock: number) => {
    if (stock === 0) return "out_of_stock";
    if (stock <= 20) return "low_stock";
    return "in_stock";
  };

  const getStockStatusLabel = (status: string) => {
    switch (status) {
      case "in_stock": return "In Stock";
      case "low_stock": return "Low Stock";
      case "out_of_stock": return "Out of Stock";
      default: return status;
    }
  };

  const formatMedicines = (medicines: any) => {
    if (Array.isArray(medicines)) {
      return medicines.map(med => `${med.name} x${med.quantity}`).join(', ');
    }
    return 'N/A';
  };

  if (itemsLoading || requestsLoading) {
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
            Pharmacy Management
          </h2>
          <p className="text-muted-foreground">Manage medicine inventory, prescriptions, and orders</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="secondary" data-testid="button-import-stock">
            <Upload className="h-4 w-4 mr-2" />
            Import Stock
          </Button>
          <Button data-testid="button-add-medicine">
            <Plus className="h-4 w-4 mr-2" />
            Add Medicine
          </Button>
        </div>
      </div>

      {/* Medicine Catalog */}
      <Card>
        <CardHeader>
          <CardTitle>Medicine Catalog</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Input
                type="text"
                placeholder="Search medicines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search-medicines"
              />
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger data-testid="select-category-filter">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="pain relief">Pain Relief</SelectItem>
                  <SelectItem value="antibiotics">Antibiotics</SelectItem>
                  <SelectItem value="vitamins">Vitamins</SelectItem>
                  <SelectItem value="heart medication">Heart Medication</SelectItem>
                </SelectContent>
              </Select>
              <Select value={stockFilter} onValueChange={setStockFilter}>
                <SelectTrigger data-testid="select-stock-filter">
                  <SelectValue placeholder="All Stock Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Stock Status</SelectItem>
                  <SelectItem value="in_stock">In Stock</SelectItem>
                  <SelectItem value="low_stock">Low Stock</SelectItem>
                  <SelectItem value="out_of_stock">Out of Stock</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="secondary" data-testid="button-clear-filters">
                Clear Filters
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted">
                  <TableHead>Medicine</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Price (₨)</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredItems.map((item) => (
                  <TableRow key={item.id} className="hover:bg-muted/50" data-testid={`row-medicine-${item.id}`}>
                    <TableCell>
                      <div>
                        <div className="font-medium" data-testid={`text-medicine-name-${item.id}`}>
                          {item.name}
                        </div>
                        <div className="text-sm text-muted-foreground" data-testid={`text-medicine-description-${item.id}`}>
                          {item.description || 'N/A'}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell data-testid={`text-category-${item.id}`}>
                      {item.category}
                    </TableCell>
                    <TableCell className="font-medium" data-testid={`text-price-${item.id}`}>
                      {item.price}
                    </TableCell>
                    <TableCell data-testid={`text-stock-${item.id}`}>
                      {item.stock} units
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={getStockStatus(item.stock)}>
                        {getStockStatusLabel(item.status)}
                      </StatusBadge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-primary hover:text-primary/80"
                          data-testid={`button-edit-${item.id}`}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        {item.status === "out_of_stock" ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-green-600 hover:text-green-700"
                            data-testid={`button-reorder-${item.id}`}
                          >
                            <ShoppingCart className="h-4 w-4" />
                          </Button>
                        ) : item.status === "low_stock" ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-orange-600 hover:text-orange-700"
                            data-testid={`button-add-stock-${item.id}`}
                          >
                            <PlusCircle className="h-4 w-4" />
                          </Button>
                        ) : (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:text-red-700"
                            data-testid={`button-mark-shortage-${item.id}`}
                          >
                            <AlertTriangle className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Pending Requests */}
      <Card>
        <CardHeader>
          <CardTitle>Pending Pharmacy Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted">
                  <TableHead>Request ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Medicines</TableHead>
                  <TableHead>Prescription</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingRequests.map((request) => (
                  <TableRow key={request.id} className="hover:bg-muted/50" data-testid={`row-request-${request.id}`}>
                    <TableCell className="font-medium" data-testid={`text-request-number-${request.id}`}>
                      #{request.requestNumber}
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium" data-testid={`text-customer-name-${request.id}`}>
                          {request.customerName}
                        </div>
                        <div className="text-sm text-muted-foreground" data-testid={`text-customer-phone-${request.id}`}>
                          {request.customerPhone}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm" data-testid={`text-medicines-${request.id}`}>
                        {formatMedicines(request.medicines)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80" data-testid={`button-view-prescription-${request.id}`}>
                        <FileText className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    </TableCell>
                    <TableCell className="font-medium" data-testid={`text-total-${request.id}`}>
                      {formatCurrency(request.total)}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={request.status}>
                        {request.status === "out_of_stock" ? "Out of Stock" : request.status}
                      </StatusBadge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        {request.status === 'pending' ? (
                          <>
                            <Button
                              size="sm"
                              className="bg-green-600 hover:bg-green-700"
                              onClick={() => updateRequestMutation.mutate({ id: request.id, status: 'approved' })}
                              disabled={updateRequestMutation.isPending}
                              data-testid={`button-approve-${request.id}`}
                            >
                              Approve
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => updateRequestMutation.mutate({ id: request.id, status: 'rejected' })}
                              disabled={updateRequestMutation.isPending}
                              data-testid={`button-reject-${request.id}`}
                            >
                              Reject
                            </Button>
                          </>
                        ) : (
                          <Button
                            size="sm"
                            className="bg-orange-600 hover:bg-orange-700"
                            data-testid={`button-notify-${request.id}`}
                          >
                            Notify
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="p-4 border-t border-border flex items-center justify-between">
            <span className="text-sm text-muted-foreground" data-testid="text-requests-info">
              Showing {pendingRequests.length} pending requests
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
