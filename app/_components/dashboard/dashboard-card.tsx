import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

interface DashboardCardProps {
  title: string;
  value: number;
  color: string;
}

const DashboardCard = ({ title, value, color }: DashboardCardProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-normal">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex justify-center">
        <span className={`text-4xl font-bold ${color}`}>{value}</span>
      </CardContent>
    </Card>
  );
};

export default DashboardCard;
