import { X, Thermometer, Droplets } from 'lucide-react';
import { LabSpace } from './LabSpaceCard';
import { HistoryChart, HistoryData } from './HistoryChart';

interface Props {
  space: LabSpace;
  history: HistoryData[];
  onClose: () => void;
}

export function SpaceDetailModal({ space, history, onClose }: Props) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Cabeçalho do Modal */}
        <div className="flex justify-between items-center p-6 border-b">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{space.name}</h2>
            <p className="text-sm text-gray-500">Monitoramento detalhado das últimas 24h</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        {/* Conteúdo */}
        <div className="p-6 space-y-8">
          {/* Grid de métricas atuais */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
              <div className="flex items-center gap-2 text-blue-700 mb-1">
                <Thermometer className="w-4 h-4" />
                <span className="text-sm font-medium">Temperatura Atual</span>
              </div>
              <p className="text-2xl font-bold text-blue-900">{space.temperature}°C</p>
              <p className="text-xs text-blue-600 mt-1">Ideal: {space.tempMin}°C - {space.tempMax}°C</p>
            </div>

            <div className="bg-cyan-50 p-4 rounded-xl border border-cyan-100">
              <div className="flex items-center gap-2 text-cyan-700 mb-1">
                <Droplets className="w-4 h-4" />
                <span className="text-sm font-medium">Umidade Atual</span>
              </div>
              <p className="text-2xl font-bold text-cyan-900">{space.humidity}%</p>
              <p className="text-xs text-cyan-600 mt-1">Ideal: {space.humidityMin}% - {space.humidityMax}%</p>
            </div>
          </div>

          {/* Gráfico Histórico */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Histórico de Variação</h3>
            <HistoryChart data={history} />
          </div>
        </div>

        {/* Rodapé */}
        <div className="p-6 border-t bg-gray-50 text-right">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}