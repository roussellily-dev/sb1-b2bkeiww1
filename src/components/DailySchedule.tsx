import React, { useState } from 'react';
import { Calendar, Plus, Filter, MapPin, Clock } from 'lucide-react';
import ScheduleTimeSlots from './schedule/ScheduleTimeSlots';
import PatientModal from './modals/PatientModal';

const DailySchedule: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [isPatientModalOpen, setIsPatientModalOpen] = useState(false);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);

  const handleAddAppointment = (timeSlot: string) => {
    setSelectedTimeSlot(timeSlot);
    setIsPatientModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Planning journalier</h1>
          <p className="text-gray-600">Organisez votre tournée de soins</p>
        </div>
        
        <div className="flex items-center gap-3">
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
          
          <button 
            onClick={() => setIsPatientModalOpen(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span className="font-medium">Ajouter RDV</span>
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-600">Total patients</p>
          <p className="text-2xl font-bold text-gray-900">14</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-600">Temps estimé</p>
          <p className="text-2xl font-bold text-blue-600">6h 30m</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-600">Distance</p>
          <p className="text-2xl font-bold text-green-600">45 km</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-600">CA estimé</p>
          <p className="text-2xl font-bold text-purple-600">285€</p>
        </div>
      </div>

      {/* Schedule */}
      <ScheduleTimeSlots 
        selectedDate={selectedDate}
        onAddAppointment={handleAddAppointment}
      />

      {/* Route Optimization */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-green-600" />
            Optimisation de tournée
          </h3>
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium">
            Optimiser l'itinéraire
          </button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Itinéraire actuel</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">Temps total: 6h 30m</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">Distance: 45 km</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Optimisation suggérée</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-green-500" />
                <span className="text-green-600">Gain: -35 minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-green-500" />
                <span className="text-green-600">Économie: -8 km</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <PatientModal 
        isOpen={isPatientModalOpen}
        onClose={() => {
          setIsPatientModalOpen(false);
          setSelectedTimeSlot(null);
        }}
        timeSlot={selectedTimeSlot}
      />
    </div>
  );
};

export default DailySchedule;