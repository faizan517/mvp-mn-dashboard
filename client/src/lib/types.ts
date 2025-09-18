export interface DashboardStats {
  activeDoctors: number;
  totalCustomers: number;
  ordersToday: number;
  revenue: number;
  pendingRequests: number;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string;
    tension?: number;
    fill?: boolean;
  }[];
}
