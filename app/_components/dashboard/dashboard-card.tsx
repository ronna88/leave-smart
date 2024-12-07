import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

interface DashboardCardProps {
  title: string;
  value: number;
}

const DashboardCard = ({ title, value }: DashboardCardProps) => {
  return (
    <Card className="flex min-h-48 min-w-72 max-w-72 flex-col items-center">
      <CardHeader>
        <CardTitle className="py-2 text-4xl font-bold text-primary">
          {value}
        </CardTitle>
      </CardHeader>
      <CardContent className="text-center">
        <span className="text-lg font-medium">{title}</span>
      </CardContent>
    </Card>
  );
};

export default DashboardCard;
