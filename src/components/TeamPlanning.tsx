import React, { useState } from 'react';
import { Users, Calendar, Plus, Filter } from 'lucide-react';

const TeamPlanning: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [viewMode, setViewMode] = useState<'day' | 'week'>('day');

  const nurses = [
    {
      id: '1',
      name: 'Marie Jeanne',
      color: 'bg-blue-500',
      status: 'available',
      workingHours: '8h-18h',
      patients: 12
    },
    {
      id: '2',
      name: 'Sophie Martin',
      color: 'bg-green-500',
      status: 'unavailable',
      unavailableReason: 'Congés',
      workingHours: '9h-17h',
      patients: 0
    },
    {
      id: '3',
      name: 'Pierre Dubois',
      color: 'bg-purple-500',
      status: 'available',
      workingHours: '7h-16h',
      patients: 8
    },
    {
      id: '4',
      name: 'Julie Lefebvre',
      color: 'bg-teal-500',
      status: 'partial',
      unavailableReason: 'Formation (14h-18h)',
      workingHours: '8h-14h',
      patients: 6
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Planning équipe</h1>
          <p className="text-gray-600">Vue collaborative du planning de l'équipe</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('day')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'day' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Jour
            </button>
            <button
              onClick={() => setViewMode('week')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'week' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Semaine
            </button>
          </div>
          
          <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-gray-200">
            <Calendar className="w-4 h-4 text-gray-400" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="border-none outline-none bg-transparent text-sm"
            />
          </div>
          
          <button className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
            <Filter className="w-4 h-4 text-gray-400" />
            <span className="text-sm font-medium">Filtres</span>
          </button>
        </div>
      </div>

      {/* Team Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {nurses.map((nurse) => (
          <div key={nurse.id} className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-3 h-3 rounded-full ${nurse.color}`}></div>
              <h3 className="font-medium text-gray-900">{nurse.name}</h3>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Statut:</span>
                <span className={`font-medium ${
                  nurse.status === 'available' ? 'text-green-600' :
                  nurse.status === 'unavailable' ? 'text-red-600' :
                  'text-amber-600'
                }`}>
                  {nurse.status === 'available' ? 'Disponible' :
                   nurse.status === 'unavailable' ? 'Indisponible' :
                   'Partiel'}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Horaires:</span>
                <span className="font-medium text-gray-900">{nurse.workingHours}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Patients:</span>
                <span className="font-medium text-gray-900">{nurse.patients}</span>
              </div>
              
              {nurse.unavailableReason && (
                <div className="mt-2 p-2 bg-amber-50 rounded text-xs text-amber-700">
                  {nurse.unavailableReason}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Team Schedule Grid */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            Planning détaillé - {new Date(selectedDate).toLocaleDateString('fr-FR')}
          </h3>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-full">
            {/* Header */}
            <div className="grid grid-cols-13 gap-px bg-gray-200">
              <div className="bg-gray-50 p-3 text-sm font-medium text-gray-900">
                Infirmier
              </div>
              {Array.from({ length: 12 }, (_, i) => i + 8).map((hour) => (
                <div key={hour} className="bg-gray-50 p-3 text-center text-sm font-medium text-gray-900">
                  {hour}h
                </div>
              ))}
            </div>

            {/* Schedule Rows */}
            {nurses.map((nurse) => (
              <div key={nurse.id} className="grid grid-cols-13 gap-px bg-gray-200">
                <div className="bg-white p-3">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${nurse.color}`}></div>
                    <span className="font-medium text-gray-900 text-sm">{nurse.name}</span>
                  </div>
                  <span className="text-xs text-gray-600">{nurse.patients} patients</span>
                </div>
                
                {Array.from({ length: 12 }, (_, i) => i + 8).map((hour) => (
                  <div key={hour} className="bg-white p-2 min-h-[60px] hover:bg-gray-50 cursor-pointer relative">
                    {/* Sample appointments */}
                    {nurse.status === 'available' && (
                      <>
                        {hour === 9 && nurse.id === '1' && (
                          <div className="absolute inset-1 bg-blue-100 border border-blue-300 rounded p-1 text-xs">
                            <div className="font-medium text-blue-900">Mme Dubois</div>
                            <div className="text-blue-700">Injection</div>
                          </div>
                        )}
                        {hour === 11 && nurse.id === '1' && (
                          <div className="absolute inset-1 bg-green-100 border border-green-300 rounded p-1 text-xs">
                            <div className="font-medium text-green-900">M. Martin</div>
                            <div className="text-green-700">Pansement</div>
                          </div>
                        )}
                        {hour === 10 && nurse.id === '3' && (
                          <div className="absolute inset-1 bg-purple-100 border border-purple-300 rounded p-1 text-xs">
                            <div className="font-medium text-purple-900">Mme Klein</div>
                            <div className="text-purple-700">Toilette</div>
                          </div>
                        )}
                      </>
                    )}
                    
                    {nurse.status === 'unavailable' && (
                      <div className="absolute inset-1 bg-red-50 border border-red-200 rounded flex items-center justify-center">
                        <span className="text-red-600 text-xs">Indispo</span>
                      </div>
                    )}
                    
                    {nurse.status === 'partial' && hour >= 14 && (
                      <div className="absolute inset-1 bg-amber-50 border border-amber-200 rounded flex items-center justify-center">
                        <span className="text-amber-600 text-xs">Formation</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center gap-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-left">
            <Plus className="w-5 h-5 text-blue-600" />
            <div>
              <div className="font-medium text-blue-900">Ajouter indisponibilité</div>
              <div className="text-sm text-blue-700">Congés, formation, etc.</div>
            </div>
          </button>
          
          <button className="flex items-center gap-3 p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-left">
            <Users className="w-5 h-5 text-green-600" />
            <div>
              <div className="font-medium text-green-900">Réattribuer patient</div>
              <div className="text-sm text-green-700">Changer d'infirmier</div>
            </div>
          </button>
          
          <button className="flex items-center gap-3 p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors text-left">
            <Calendar className="w-5 h-5 text-purple-600" />
            <div>
              <div className="font-medium text-purple-900">Optimiser planning</div>
              <div className="text-sm text-purple-700">Réorganiser automatiquement</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TeamPlanning;