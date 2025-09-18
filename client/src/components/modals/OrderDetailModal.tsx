import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, User, FileText, Download, Check, X, Upload } from "lucide-react";
import type { Order, OrderItem } from "@shared/schema";
import StatusBadge from "../ui/StatusBadge";

interface OrderDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order?: Order & { items?: OrderItem[] };
}

export default function OrderDetailModal({ open, onOpenChange, order }: OrderDetailModalProps) {
  if (!order) return null;

  const formatDate = (date: Date | string) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(date));
  };

  const subtotal = order.items?.reduce((sum, item) => sum + parseFloat(item.amount), 0) || parseFloat(order.amount);
  const discount = parseFloat(order.discount || '0');
  const total = subtotal - discount;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid="modal-order-detail">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            Order Details - {order.serviceType}
          </DialogTitle>
          <div className="flex items-center space-x-4 mt-2">
            <StatusBadge status={order.status}>{order.status}</StatusBadge>
            <span className="text-sm text-muted-foreground">Order ID: {order.orderNumber}</span>
          </div>
        </DialogHeader>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Order Information */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Order Information</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">City:</span>
                  <span className="font-medium">{order.city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Created On:</span>
                  <span className="font-medium">{formatDate(order.createdAt!)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Schedule Date:</span>
                  <span className="font-medium">{order.scheduledAt ? formatDate(order.scheduledAt) : 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Service Type:</span>
                  <span className="font-medium">{order.serviceType}</span>
                </div>
              </div>
            </div>

            {/* Customer Information */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Customer Information</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Customer Name:</span>
                  <span className="font-medium">{order.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Customer Contact:</span>
                  <span className="font-medium">{order.customerPhone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Payment Status:</span>
                  <StatusBadge status={order.paymentStatus}>{order.paymentStatus}</StatusBadge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Payment Method:</span>
                  <span className="font-medium">{order.paymentMethod || 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Description:</span>
                  <span className="font-medium">{order.description || 'N/A'}</span>
                </div>
              </div>
              
              {order.billingAddress && (
                <div className="mt-6">
                  <h4 className="font-semibold text-foreground mb-4">Billing Address</h4>
                  <p className="text-sm text-muted-foreground">{order.billingAddress}</p>
                </div>
              )}
            </div>
          </div>

          {/* Order Items Table */}
          {order.items && order.items.length > 0 && (
            <div className="mt-8">
              <h4 className="font-semibold text-foreground mb-4">Order Details</h4>
              <div className="overflow-x-auto">
                <table className="w-full border border-border rounded-lg">
                  <thead className="bg-muted">
                    <tr>
                      <th className="text-left p-3 font-medium">Category</th>
                      <th className="text-left p-3 font-medium">Service</th>
                      <th className="text-left p-3 font-medium">Rate (₨)</th>
                      <th className="text-left p-3 font-medium">Discount (₨)</th>
                      <th className="text-left p-3 font-medium">Amount (₨)</th>
                      <th className="text-left p-3 font-medium">Reports</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.items.map((item) => (
                      <tr key={item.id} className="border-b border-border">
                        <td className="p-3">{item.category}</td>
                        <td className="p-3">{item.service}</td>
                        <td className="p-3">{item.rate}</td>
                        <td className="p-3">{item.discount}</td>
                        <td className="p-3">{item.amount}</td>
                        <td className="p-3">
                          <Button variant="ghost" size="sm" data-testid="button-upload-report">
                            <Upload className="h-4 w-4 mr-1" />
                            Upload
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 flex justify-end">
                <div className="space-y-2 text-right">
                  <div className="flex justify-between space-x-8">
                    <span className="text-muted-foreground">Sub Total:</span>
                    <span className="font-medium">₨ {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between space-x-8">
                    <span className="text-muted-foreground">Discount:</span>
                    <span className="font-medium">₨ {discount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between space-x-8 text-lg font-semibold">
                    <span>Total Amount Due:</span>
                    <span>₨ {total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-8 flex justify-end space-x-3 flex-wrap gap-2">
            {order.serviceType === 'Laboratory Service' && (
              <Button className="bg-green-600 hover:bg-green-700" data-testid="button-collect-sample">
                <Check className="h-4 w-4 mr-2" />
                Collect Sample
              </Button>
            )}
            <Button variant="outline" data-testid="button-schedule">
              <CalendarDays className="h-4 w-4 mr-2" />
              Schedule
            </Button>
            <Button variant="outline" data-testid="button-assign">
              <User className="h-4 w-4 mr-2" />
              Assign
            </Button>
            <Button variant="secondary" data-testid="button-download-pdf">
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
            <Button className="bg-green-600 hover:bg-green-700" data-testid="button-complete">
              <Check className="h-4 w-4 mr-2" />
              Complete
            </Button>
            <Button variant="destructive" data-testid="button-cancel-order">
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
