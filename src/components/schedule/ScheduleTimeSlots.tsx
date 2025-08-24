import React from 'react';
import { Plus, Clock, MapPin, User, Phone, FileText } from 'lucide-react';

interface Appointment {
  id: string;
  time: string;
  duration: number;
  patient: {
    name: string;
    phone: string;
    address: string;
  };
  care: string;
  notes: string;
  status: 'planned' | 'in-progress' | 'completed' | 'cancelled';
  ngapCode: string;
  amount: number;
}

interface ScheduleTimeSlotsProps {
  selectedDate: string;
  onAddAppointment: (timeSlot: string) => void;
}

const ScheduleTimeSlots: React.FC<ScheduleTimeSlotsProps> = ({ 
  selectedDate, 
  onAddAppointment 
}) => {
  // Generate time slots from 7:00 to 19:00 every 15 minutes
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 7; hour <= 19; hour++) {
      for (let minute = 0; minute < 60; minute += 15) {
        const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        slots.push(timeString);
      }
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  // Sample appointments data
  const appointments: Appointment[] = [
    {
      id: '1',
      time: '08:30',
      duration: 30,
      patient: {
        name: 'Mme Dubois Marie',
        phone: '06 12 34 56 78',
        address: '12 rue des Lilas, 75011 Paris'
      },
      care: 'Injection insuline + glycémie',
      notes: 'Diabétique type 2 - Surveillance glycémie',
      status: 'completed',
      ngapCode: 'AMI 4',
      amount: 26.25
    },
    {
      id: '2',
      time: '09:15',
      duration: 45,
      patient: {
        name: 'M. Martin Pierre',
        phone: '06 87 65 43 21',
        address: '8 avenue du Général, 75011 Paris'
      },
      care: 'Pansement plaie chronique',
      notes: 'Ulcère variqueux jambe droite',
      status: 'in-progress',
      ngapCode: 'AMI 4',
      amount: 26.25
    },
    {
      id: '3',
      time: '10:00',
      duration: 60,
      patient: {
        name: 'Mme Petit Sophie',
        phone: '06 11 22 33 44',
        address: '25 boulevard Voltaire, 75011 Paris'
      },
      care: 'Toilette complète + médicaments',
      notes: 'Perte d\'autonomie - Aide ADL',
      status: 'planned',
      ngapCode: 'AIS 3',
      amount: 20.50
    }
  ];

  const getAppointmentForSlot = (time: string) => {
    return appointments.find(apt => apt.time === time);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 border-green-300 text-green-800';
      case 'in-progress':
        return 'bg-blue-100 border-blue-300 text-blue-800';
      case 'planned':
        return 'bg-white border-gray-300 text-gray-800';
      case 'cancelled':
        return 'bg-red-100 border-red-300 text-red-800';
      default:
        return 'bg-white border-gray-300 text-gray-800';
    }
  };

  const isSlotOccupied = (time: string) => {
    const appointment = getAppointmentForSlot(time);
    if (!appointment) return false;
    
    const [hours, minutes] = time.split(':').map(Number);
    const currentMinutes = hours * 60 + minutes;
    
    const [aptHours, aptMinutes] = appointment.time.split(':').map(Number);
    const aptStart = aptHours * 60 + aptMinutes;
    const aptEnd = aptStart + appointment.duration;
    
    return currentMinutes >= aptStart && currentMinutes < aptEnd;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Planning détaillé</h3>
        <p className="text-sm text-gray-600 mt-1">
          {new Date(selectedDate).toLocaleDateString('fr-FR', { 
            weekday: 'long', 
            day: 'numeric', 
            month: 'long', 
            year: 'numeric' 
          })}
        </p>
      </div>

      <div className="overflow-auto max-h-96">
        <div className="grid grid-cols-1 gap-1">
          {timeSlots.map((time) => {
            const appointment = getAppointmentForSlot(time);
            const isOccupied = isSlotOccupied(time);
            
            if (appointment && appointment.time === time) {
              // Main appointment card
              return (
                <div
                  key={time}
                  className={`p-4 border-l-4 ${getStatusColor(appointment.status)} transition-all hover:shadow-sm cursor-pointer`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-semibold text-gray-900">{appointment.time}</span>
                        <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                          {appointment.duration}min
                        </span>
                        <span className="text-xs font-medium">
                          {appointment.ngapCode} - {appointment.amount}€
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-gray-400" />
                            <span className="font-medium text-gray-900">{appointment.patient.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{appointment.patient.phone}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{appointment.patient.address}</span>
                          </div>
                        </div>
                        
                        <div className="space-y-1">
                          <p className="font-medium text-blue-700">{appointment.care}</p>
                          <div className="flex items-start gap-2">
                            <FileText className="w-4 h-4 text-gray-400 mt-0.5" />
                            <p className="text-sm text-gray-600">{appointment.notes}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 ml-4">
                      {appointment.status === 'planned' && (
                        <>
                          <button className="px-3 py-1 bg-green-600 text-white text-xs rounded-md hover:bg-green-700 transition-colors">
                            Terminé
                          </button>
                          <button className="px-3 py-1 bg-blue-600 text-white text-xs rounded-md hover:bg-blue-700 transition-colors">
                            Transmission
                          </button>
                        </>
                      )}
                      {appointment.status === 'completed' && (
                        <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded-md font-medium">
                          ✓ Terminé
                        </span>
                      )}
                      {appointment.status === 'in-progress' && (
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-md font-medium">
                          En cours...
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            } else if (isOccupied) {
              // Continuation of appointment (empty slot)
              return (
                <div
                  key={time}
                  className="p-2 bg-gray-50 border-l-4 border-gray-200 opacity-50"
                >
                  <span className="text-xs text-gray-400">{time}</span>
                </div>
              );
            } else {
              // Empty slot
              return (
                <div
                  key={time}
                  className="p-3 hover:bg-gray-50 border-b border-gray-100 transition-colors cursor-pointer group"
                  onClick={() => onAddAppointment(time)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-gray-300" />
                      <span className="text-sm text-gray-500">{time}</span>
                    </div>
                    <button className="opacity-0 group-hover:opacity-100 flex items-center gap-1 text-blue-600 text-xs hover:text-blue-700 transition-opacity">
                      <Plus className="w-3 h-3" />
                      Ajouter
                    </button>
                  </div>
                </div>
              );
            }
          })}
        </div>
      </div>
    </div>
  );
};

export default ScheduleTimeSlots;