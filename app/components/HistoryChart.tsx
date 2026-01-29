import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export interface HistoryData {
  time: string;
  temperature: number;
  humidity: number;
}

interface Props {
  data: HistoryData[];
}

export function HistoryChart({ data }: Props) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="temperature" stroke="#3b82f6" name="Temp °C" />
          <Line type="monotone" dataKey="humidity" stroke="#06b6d4" name="Umid %" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}