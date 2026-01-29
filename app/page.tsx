'use client'; // <-- Adicione esta linha aqui
import { useState, useEffect } from 'react';
import { LabSpaceCard, LabSpace } from '@/app/components/LabSpaceCard';
import { SpaceDetailModal } from '@/app/components/SpaceDetailModal';
import { HistoryData } from '@/app/components/HistoryChart';
import { AlertTriangle, CheckCircle } from 'lucide-react';

// Gera dados históricos mockados
function generateHistoryData(): HistoryData[] {
  const data: HistoryData[] = [];
  const now = new Date();
  
  for (let i = 23; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    data.push({
      time: time.getHours() + ':00',
      temperature: 20 + Math.random() * 6,
      humidity: 45 + Math.random() * 20
    });
  }
  
  return data;
}

// Dados mockados dos espaços do laboratório
const initialSpaces: LabSpace[] = [
  {
    id: '1',
    name: 'Sala de Cultivo',
    temperature: 23.5,
    humidity: 55,
    tempMin: 20,
    tempMax: 25,
    humidityMin: 50,
    humidityMax: 70
  },
  {
    id: '2',
    name: 'Sala de Análises',
    temperature: 21.8,
    humidity: 48,
    tempMin: 18,
    tempMax: 24,
    humidityMin: 40,
    humidityMax: 60
  },
  {
    id: '3',
    name: 'Sala de Armazenamento',
    temperature: 18.2,
    humidity: 42,
    tempMin: 15,
    tempMax: 20,
    humidityMin: 35,
    humidityMax: 55
  },
  {
    id: '4',
    name: 'Incubadora 1',
    temperature: 37.1,
    humidity: 65,
    tempMin: 36,
    tempMax: 38,
    humidityMin: 60,
    humidityMax: 80
  },
  {
    id: '5',
    name: 'Câmara Fria',
    temperature: 4.2,
    humidity: 45,
    tempMin: 2,
    tempMax: 8,
    humidityMin: 40,
    humidityMax: 60
  },
  {
    id: '6',
    name: 'Sala de Esterilização',
    temperature: 26.5,
    humidity: 38,
    tempMin: 22,
    tempMax: 28,
    humidityMin: 30,
    humidityMax: 50
  }
];

export default function App() {
  const [spaces, setSpaces] = useState<LabSpace[]>(initialSpaces);
  const [selectedSpace, setSelectedSpace] = useState<LabSpace | null>(null);
  const [historyData, setHistoryData] = useState<HistoryData[]>([]);

  // Simula atualização dos dados em tempo real
  useEffect(() => {
    const interval = setInterval(() => {
      setSpaces(prevSpaces => 
        prevSpaces.map(space => ({
          ...space,
          temperature: parseFloat((space.temperature + (Math.random() - 0.5) * 0.5).toFixed(1)),
          humidity: parseFloat((space.humidity + (Math.random() - 0.5) * 2).toFixed(1))
        }))
      );
    }, 5000); // Atualiza a cada 5 segundos

    return () => clearInterval(interval);
  }, []);

  const handleSpaceClick = (space: LabSpace) => {
    setSelectedSpace(space);
    setHistoryData(generateHistoryData());
  };

  const alertSpaces = spaces.filter(space => {
    const isTempNormal = space.temperature >= space.tempMin && space.temperature <= space.tempMax;
    const isHumidityNormal = space.humidity >= space.humidityMin && space.humidity <= space.humidityMax;
    return !isTempNormal || !isHumidityNormal;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Sistema de Monitoramento - Laboratório</h1>
          <p className="text-gray-600 mt-1">Controle de temperatura e umidade em tempo real</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {alertSpaces.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-red-900">Atenção: Condições fora do ideal</h3>
              <p className="text-sm text-red-700 mt-1">
                {alertSpaces.length} {alertSpaces.length === 1 ? 'espaço apresenta' : 'espaços apresentam'} temperatura ou umidade fora da faixa recomendada:
                <span className="font-medium"> {alertSpaces.map(s => s.name).join(', ')}</span>
              </p>
            </div>
          </div>
        )}

        {alertSpaces.length === 0 && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
            <p className="text-sm text-green-700">
              Todos os espaços estão com temperatura e umidade dentro dos parâmetros ideais.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {spaces.map(space => (
            <LabSpaceCard
              key={space.id}
              space={space}
              onClick={() => handleSpaceClick(space)}
            />
          ))}
        </div>
      </main>

      {selectedSpace && (
        <SpaceDetailModal
          space={selectedSpace}
          history={historyData}
          onClose={() => setSelectedSpace(null)}
        />
      )}
    </div>
  );
}