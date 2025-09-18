import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
  children: React.ReactNode;
  className?: string;
}

export default function StatusBadge({ status, children, className }: StatusBadgeProps) {
  return (
    <span 
      className={cn(
        "status-badge",
        `status-${status.toLowerCase().replace(/\s+/g, '_')}`,
        className
      )}
      data-testid={`status-${status.toLowerCase().replace(/\s+/g, '_')}`}
    >
      {children}
    </span>
  );
}
