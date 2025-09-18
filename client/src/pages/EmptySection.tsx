import { 
  Users, 
  UserCheck, 
  Stethoscope, 
  ClipboardList, 
  Home, 
  FlaskConical, 
  Building, 
  Package, 
  Tags, 
  Percent, 
  UserCog, 
  Settings 
} from "lucide-react";

interface EmptySectionProps {
  icon: string;
  title: string;
  description: string;
}

const iconMap = {
  Users,
  UserCheck,
  Stethoscope,
  ClipboardList,
  Home,
  FlaskConical,
  Building,
  Package,
  Tags,
  Percent,
  UserCog,
  Settings,
};

export default function EmptySection({ icon, title, description }: EmptySectionProps) {
  const IconComponent = iconMap[icon as keyof typeof iconMap] || Users;

  return (
    <div className="text-center py-12" data-testid="empty-section">
      <IconComponent className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
      <h3 className="text-2xl font-semibold text-foreground mb-2" data-testid="text-empty-title">
        {title}
      </h3>
      <p className="text-muted-foreground" data-testid="text-empty-description">
        {description}
      </p>
    </div>
  );
}
