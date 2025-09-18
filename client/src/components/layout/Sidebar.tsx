import { Link, useLocation } from "wouter";
import { 
  BarChart3, 
  Users, 
  UserCog,
  Stethoscope,
  UserCheck,
  Heart,
  ShoppingCart,
  ClipboardList,
  Home,
  Pill,
  FlaskConical,
  Building,
  Shield,
  Package,
  Tags,
  Percent,
  Settings,
  Menu,
  ChevronDown
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

interface NavItem {
  path: string;
  label: string;
  icon: any;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

const navigationItems: (NavItem | NavGroup)[] = [
  { path: "/dashboard", label: "Dashboard", icon: BarChart3 },
  {
    label: "User & Access",
    items: [
      { path: "/internal-users", label: "Internal Users", icon: Users },
      { path: "/user-roles", label: "User Roles & Groups", icon: UserCog },
    ]
  },
  {
    label: "Healthcare Management", 
    items: [
      { path: "/customers", label: "Customer Management", icon: Users },
      { path: "/doctors", label: "Doctor Management", icon: Stethoscope },
      { path: "/medical-staff", label: "Medical Staff", icon: UserCheck },
      { path: "/healthcare", label: "Healthcare Management", icon: Heart },
    ]
  },
  {
    label: "Order & Requests",
    items: [
      { path: "/orders", label: "Order Management", icon: ShoppingCart },
      { path: "/requests", label: "Request Management", icon: ClipboardList },
    ]
  },
  {
    label: "Services",
    items: [
      { path: "/homecare", label: "Homecare Duty", icon: Home },
      { path: "/pharmacy", label: "Pharmacy", icon: Pill },
      { path: "/laboratory", label: "Laboratory", icon: FlaskConical },
    ]
  },
  {
    label: "Business",
    items: [
      { path: "/corporate", label: "Corporate", icon: Building },
      { path: "/insurance", label: "Insurance", icon: Shield },
      { path: "/products", label: "Product Management", icon: Package },
      { path: "/pricing", label: "Product Pricing", icon: Tags },
      { path: "/promotions", label: "Promotions", icon: Percent },
    ]
  },
  { path: "/settings", label: "Setup & Configuration", icon: Settings },
];

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  const renderNavItem = (item: NavItem, isGroupItem = false) => {
    const Icon = item.icon;
    const active = isActive(item.path);
    
    return (
      <Link key={item.path} href={item.path}>
        <Button
          variant={active ? "secondary" : "ghost"}
          className={cn(
            "w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            active && "bg-sidebar-accent text-sidebar-accent-foreground font-medium",
            isGroupItem && "ml-4",
            collapsed && "px-3"
          )}
          data-testid={`nav-${item.path.slice(1)}`}
        >
          <Icon className="h-5 w-5 shrink-0" />
          {!collapsed && <span className="sidebar-text truncate">{item.label}</span>}
        </Button>
      </Link>
    );
  };

  const renderNavGroup = (group: NavGroup) => (
    <div key={group.label} className={cn("nav-group", collapsed && "hidden")}>
      <div className="flex items-center justify-between px-3 py-2 text-sm font-medium text-sidebar-foreground/70">
        <span className="sidebar-text">{group.label}</span>
        <ChevronDown className="h-3 w-3" />
      </div>
      <div className="space-y-1">
        {group.items.map(item => renderNavItem(item, true))}
      </div>
    </div>
  );

  return (
    <div 
      className={cn(
        "fixed inset-y-0 left-0 z-50 bg-primary text-primary-foreground transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-primary/20">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary-foreground rounded-lg flex items-center justify-center">
            <Heart className="h-5 w-5 text-primary" />
          </div>
          {!collapsed && (
            <span className="font-bold text-lg sidebar-text">MediCare</span>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className="p-1 h-8 w-8 text-primary-foreground hover:bg-primary/20"
          data-testid="button-toggle-sidebar"
        >
          <Menu className="h-4 w-4" />
        </Button>
      </div>

      {/* Navigation */}
      <nav className="p-2 space-y-2 overflow-y-auto">
        {navigationItems.map((item) => {
          if ('items' in item) {
            return renderNavGroup(item);
          } else {
            return renderNavItem(item);
          }
        })}
      </nav>
    </div>
  );
}
