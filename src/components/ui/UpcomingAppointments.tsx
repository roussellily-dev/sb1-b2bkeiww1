import React from 'react';
import { Clock, MapPin, User, Phone } from 'lucide-react';

const UpcomingAppointments: React.FC = () => {
  const appointments = [
    {
      id: 1,
      time: '08:30',
      patient: 'Mme Dubois Marie',
      address: '12 rue des Lilas, 75011 Paris',
      care: 'Injection insuline + glycémie',
      status: 'planned',
      phone: '06 12 34 56 78',
      notes: 'Diabétique - Surveillance glycémie'
    },
    {
      id: 2,
      time: '09:15',
      patient: 'M. Martin Pierre',
      address: '8 avenue du Général, 75011 Paris',
      care: 'Pansement plaie chronique',
      status: 'in-progress',
      phone: '06 87 65 43 21',
      notes: 'Ulcère variqueux jambe droite'
    },
    {
      id: 3,
      time: '10:00',
      patient: 'Mme Petit Sophie',
      address: '25 boulevard Voltaire, 75011 Paris',
      care: 'Toilette complète + médicaments',
      status: 'planned',
      phone: '06 11 22 33 44',
      notes: 'Perte d\'autonomie - Aide ADL'
    },
    {
      id: 4,
      time: '10:45',
      patient: 'M. Durand Jean',
      address: '3 rue de la Paix, 75011 Paris',
      care: 'Prélèvement sanguin',
      status: 'planned',
      phone: '06 99 88 77 66',
      notes: 'À jeun - Bilan hépatique'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'planned':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Terminé';
      case 'in-progress':
        return 'En cours';
      case 'planned':
        return 'Planifié';
      default:
        return 'Planifié';
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Planning du jour</h3>
        <span className="text-sm text-gray-600">
          {appointments.length} rendez-vous
        </span>
      </div>

      <div className="space-y-4">
        {appointments.map((appointment) => (
          <div 
            key={appointment.id}
            className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="font-semibold text-gray-900">{appointment.time}</span>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(appointment.status)}`}>
                    {getStatusText(appointment.status)}
                  </span>
                </div>
                
                <div className="flex items-center gap-2 mb-2">
                  <User className="w-4 h-4 text-gray-400" />
                  <span className="font-medium text-gray-900">{appointment.patient}</span>
                </div>
                
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{appointment.address}</span>
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{appointment.phone}</span>
                </div>
                
                <p className="text-sm font-medium text-blue-700 mb-1">{appointment.care}</p>
                <p className="text-xs text-gray-500">{appointment.notes}</p>
              </div>
              
              <div className="flex gap-2 ml-4">
                <button className="px-3 py-1 bg-green-600 text-white text-xs rounded-md hover:bg-green-700 transition-colors">
                  Marquer fait
                </button>
                <button className="px-3 py-1 bg-blue-600 text-white text-xs rounded-md hover:bg-blue-700 transition-colors">
                  Transmission
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingAppointments;