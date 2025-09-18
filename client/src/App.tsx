import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState } from "react";
import Sidebar from "./components/layout/Sidebar";
import TopBar from "./components/layout/TopBar";
import Dashboard from "./pages/Dashboard";
import InternalUsers from "./pages/InternalUsers";
import Doctors from "./pages/Doctors";
import Orders from "./pages/Orders";
import Pharmacy from "./pages/Pharmacy";
import Insurance from "./pages/Insurance";
import EmptySection from "./pages/EmptySection";

function Router() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        collapsed={sidebarCollapsed} 
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
      />
      
      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-64'}`}>
        <TopBar />
        
        <main className="p-6">
          <div className="fade-in">
            <Switch>
              <Route path="/" component={Dashboard} />
              <Route path="/dashboard" component={Dashboard} />
              <Route path="/internal-users" component={InternalUsers} />
              <Route path="/doctors" component={Doctors} />
              <Route path="/orders" component={Orders} />
              <Route path="/pharmacy" component={Pharmacy} />
              <Route path="/insurance" component={Insurance} />
              
              {/* Empty sections for other modules */}
              <Route path="/customers">
                <EmptySection 
                  icon="Users" 
                  title="Customer Management" 
                  description="Customer management features will be displayed here" 
                />
              </Route>
              <Route path="/medical-staff">
                <EmptySection 
                  icon="UserCheck" 
                  title="Medical Staff Management" 
                  description="Medical staff management features will be displayed here" 
                />
              </Route>
              <Route path="/healthcare">
                <EmptySection 
                  icon="Stethoscope" 
                  title="Healthcare Management" 
                  description="Healthcare management features will be displayed here" 
                />
              </Route>
              <Route path="/requests">
                <EmptySection 
                  icon="ClipboardList" 
                  title="Request Management" 
                  description="Request management features will be displayed here" 
                />
              </Route>
              <Route path="/homecare">
                <EmptySection 
                  icon="Home" 
                  title="Homecare Duty Management" 
                  description="Homecare duty management features will be displayed here" 
                />
              </Route>
              <Route path="/laboratory">
                <EmptySection 
                  icon="Flask" 
                  title="Laboratory Management" 
                  description="Laboratory management features will be displayed here" 
                />
              </Route>
              <Route path="/corporate">
                <EmptySection 
                  icon="Building" 
                  title="Corporate Management" 
                  description="Corporate management features will be displayed here" 
                />
              </Route>
              <Route path="/products">
                <EmptySection 
                  icon="Package" 
                  title="Product Management" 
                  description="Product management features will be displayed here" 
                />
              </Route>
              <Route path="/pricing">
                <EmptySection 
                  icon="Tags" 
                  title="Product Pricing" 
                  description="Product pricing features will be displayed here" 
                />
              </Route>
              <Route path="/promotions">
                <EmptySection 
                  icon="Percent" 
                  title="Promotions & Packages" 
                  description="Promotion management features will be displayed here" 
                />
              </Route>
              <Route path="/user-roles">
                <EmptySection 
                  icon="UserCog" 
                  title="User Roles & Groups" 
                  description="User roles and groups management will be displayed here" 
                />
              </Route>
              <Route path="/settings">
                <EmptySection 
                  icon="Settings" 
                  title="Setup & Configuration" 
                  description="System configuration options will be displayed here" 
                />
              </Route>
            </Switch>
          </div>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
