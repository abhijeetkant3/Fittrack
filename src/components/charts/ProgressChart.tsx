
import React, { useState } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ProgressData, ChartTimeframe } from '@/types';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

type ProgressChartProps = {
  data: ProgressData[];
  title: string;
};

export const ProgressChart: React.FC<ProgressChartProps> = ({ data, title }) => {
  const [timeframe, setTimeframe] = useState<ChartTimeframe>('1M');
  
  const filterDataByTimeframe = (data: ProgressData[], timeframe: ChartTimeframe) => {
    if (timeframe === 'All') return data;
    
    const now = new Date();
    let cutoffDate = new Date();
    
    switch (timeframe) {
      case '1W': // 1 Week
        cutoffDate.setDate(now.getDate() - 7);
        break;
      case '1M': // 1 Month
        cutoffDate.setMonth(now.getMonth() - 1);
        break;
      case '3M': // 3 Months
        cutoffDate.setMonth(now.getMonth() - 3);
        break;
      case '6M': // 6 Months
        cutoffDate.setMonth(now.getMonth() - 6);
        break;
      case '1Y': // 1 Year
        cutoffDate.setFullYear(now.getFullYear() - 1);
        break;
      default:
        return data;
    }
    
    return data.filter(item => new Date(item.date) >= cutoffDate);
  };
  
  const filteredData = filterDataByTimeframe(data, timeframe);
  
  const formatDate = (dateString: string) => {
    return format(new Date(dateString), 'MMM d');
  };
  
  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>{title}</CardTitle>
        <ToggleGroup type="single" value={timeframe} onValueChange={(value) => {
          if (value) setTimeframe(value as ChartTimeframe);
        }}>
          <ToggleGroupItem value="1W">1W</ToggleGroupItem>
          <ToggleGroupItem value="1M">1M</ToggleGroupItem>
          <ToggleGroupItem value="3M">3M</ToggleGroupItem>
          <ToggleGroupItem value="6M">6M</ToggleGroupItem>
          <ToggleGroupItem value="1Y">1Y</ToggleGroupItem>
          <ToggleGroupItem value="All">All</ToggleGroupItem>
        </ToggleGroup>
      </CardHeader>
      <CardContent className="h-[300px]">
        {filteredData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={filteredData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                tickFormatter={formatDate}
                minTickGap={30}
              />
              <YAxis />
              <Tooltip 
                labelFormatter={(value) => format(new Date(value), 'MMM d, yyyy')}
                formatter={(value) => [`${value} lbs`, 'Weight']}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="value" 
                name="Weight (lbs)"
                stroke="#0284C7" 
                strokeWidth={2}
                activeDot={{ r: 6 }} 
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center">
            <p className="text-muted-foreground">No data available for this timeframe</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
