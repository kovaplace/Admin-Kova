import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

interface RevenueChartProps {
  data: Array<{
    month: string;
    products: number;
    apartments: number;
  }>;
}

export function RevenueChart({ data }: RevenueChartProps) {
  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Revenue Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip 
              formatter=(value: number) => `₦${value.toLocaleString()}`}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="products"
              stroke="#3b82f6"
              strokeWidth={2}
              name="Products Revenue"
              isAnimationActive={false}
            />
            <Line
              type="monotone"
              dataKey="apartments"
              stroke="#10b981"
              strokeWidth={2}
              name="Apartments Revenue"
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
