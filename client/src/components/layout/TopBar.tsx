import { Bell, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/dashboard": "Dashboard", 
  "/internal-users": "Internal User Management",
  "/customers": "Customer Management",
  "/doctors": "Doctor Management",
  "/medical-staff": "Medical Staff Management",
  "/healthcare": "Healthcare Management",
  "/orders": "Order Management",
  "/requests": "Request Management",
  "/homecare": "Homecare Duty Management",
  "/pharmacy": "Pharmacy Management",
  "/laboratory": "Laboratory Management",
  "/corporate": "Corporate Management",
  "/insurance": "Insurance Management",
  "/products": "Product Management",
  "/pricing": "Product Pricing",
  "/promotions": "Promotions & Packages",
  "/user-roles": "User Roles & Groups",
  "/settings": "Setup & Configuration"
};

export default function TopBar() {
  const [location] = useLocation();
  const currentTitle = pageTitles[location] || "Dashboard";

  return (
    <header className="bg-card border-b border-border h-16 flex items-center justify-between px-6">
      <div className="flex items-center space-x-4">
        <h1 className="text-xl font-semibold text-foreground" data-testid="text-page-title">
          {currentTitle}
        </h1>
        <nav className="text-sm text-muted-foreground">
          <span data-testid="text-breadcrumb">Home / {currentTitle}</span>
        </nav>
      </div>
      
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          size="sm"
          className="p-2 hover:bg-accent rounded-lg"
          data-testid="button-notifications"
        >
          <Bell className="h-5 w-5 text-muted-foreground" />
        </Button>
        
        <div className="flex items-center space-x-3">
          <div className="text-right">
            <div className="text-sm font-medium text-foreground">MediQ Administrator</div>
            <div className="text-xs text-muted-foreground">Admin</div>
          </div>
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <span className="text-primary-foreground text-sm font-medium">MA</span>
          </div>
        </div>
      </div>
    </header>
  );
}
