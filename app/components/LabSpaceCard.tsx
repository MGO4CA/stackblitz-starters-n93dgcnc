import { Thermometer, Droplets, AlertCircle } from 'lucide-react';

export interface LabSpace {
  id: string;
  name: string;
  temperature: number;
  humidity: number;
  tempMin: number;
  tempMax: number;
  humidityMin: number;
  humidityMax: number;
}

interface Props {
  space: LabSpace;
  onClick: () => void;
}

export function LabSpaceCard({ space, onClick }: Props) {
  const isTempAlert = space.temperature < space.tempMin || space.temperature > space.tempMax;
  const isHumAlert = space.humidity < space.humidityMin || space.humidity > space.humidityMax;

  return (
    <div 
      onClick={onClick}
      className={`p-6 rounded-xl border-2 transition-all cursor-pointer hover:shadow-lg bg-white ${
        isTempAlert || isHumAlert ? 'border-red-200 bg-red-50/30' : 'border-gray-200 shadow-sm'
      }`}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-bold text-gray-800">{space.name}</h3>
        {(isTempAlert || isHumAlert) && <AlertCircle className="text-red-500 w-5 h-5 animate-pulse" />}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-600">
            <Thermometer className="w-4 h-4" />
            <span>Temperatura</span>
          </div>
          <span className={`font-mono font-bold ${isTempAlert ? 'text-red-600' : 'text-blue-600'}`}>
            {space.temperature.toFixed(1)}°C
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-600">
            <Droplets className="w-4 h-4" />
            <span>Umidade</span>
          </div>
          <span className={`font-mono font-bold ${isHumAlert ? 'text-red-600' : 'text-cyan-600'}`}>
            {space.humidity.toFixed(0)}%
          </span>
        </div>
      </div>
    </div>
  );
}