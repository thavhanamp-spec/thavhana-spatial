export interface Service {
  title: string;
  short: string;
  description: string;
  technologies: string[];
  icon: React.ComponentType<{
    className?: string;
    strokeWidth?: number;
  }>;
}