import React, { useState } from 'react';
import { Search, Plus, Filter, User, Phone, MapPin, Calendar } from 'lucide-react';

const PatientManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const patients = [
    {
      id: '1',
      name: 'Dubois Marie',
      phone: '06 12 34 56 78',
      address: '12 rue des Lilas, 75011 Paris',
      dateOfBirth: '1945-03-15',
      lastVisit: '2024-01-15',
      nextVisit: '2024-01-16',
      pathology: 'Diabète type 2',
      careType: 'Injection insuline + glycémie',
      frequency: 'Quotidien',
      status: 'active',
      doctor: 'Dr. Martin',
      socialSecurity: '1 45 03 75 012 345 67'
    },
    {
      id: '2',
      name: 'Martin Pierre',
      phone: '06 87 65 43 21',
      address: '8 avenue du Général, 75011 Paris',
      dateOfBirth: '1952-08-22',
      lastVisit: '2024-01-15',
      nextVisit: '2024-01-17',
      pathology: 'Ulcère variqueux',
      careType: 'Pansement plaie chronique',
      frequency: '2x/semaine',
      status: 'active',
      doctor: 'Dr. Lefebvre',
      socialSecurity: '1 52 08 75 023 456 78'
    },
    {
      id: '3',
      name: 'Petit Sophie',
      phone: '06 11 22 33 44',
      address: '25 boulevard Voltaire, 75011 Paris',
      dateOfBirth: '1938-12-05',
      lastVisit: '2024-01-14',
      nextVisit: '2024-01-16',
      pathology: 'Perte d\'autonomie',
      careType: 'Toilette complète + médicaments',
      frequency: '3x/semaine',
      status: 'active',
      doctor: 'Dr. Durand',
      socialSecurity: '2 38 12 75 034 567 89'
    }
  ];

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.pathology.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'inactive':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'urgent':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des patients</h1>
          <p className="text-gray-600">Gérez votre patientèle et leurs dossiers</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Rechercher un patient..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-64"
            />
          </div>
          
          <button className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
            <Filter className="w-4 h-4 text-gray-400" />
            <span className="text-sm font-medium">Filtres</span>
          </button>
          
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4" />
            <span className="font-medium">Nouveau patient</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-600">Total patients</p>
          <p className="text-2xl font-bold text-gray-900">42</p>
          <p className="text-xs text-green-600">+3 ce mois</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-600">Patients actifs</p>
          <p className="text-2xl font-bold text-green-600">38</p>
          <p className="text-xs text-gray-500">90% du total</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-600">Moyenne âge</p>
          <p className="text-2xl font-bold text-blue-600">72 ans</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-600">Visites aujourd'hui</p>
          <p className="text-2xl font-bold text-purple-600">14</p>
        </div>
      </div>

      {/* Patients List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Liste des patients ({filteredPatients.length})
          </h3>
        </div>

        <div className="overflow-x-auto">
          <div className="space-y-1">
            {filteredPatients.map((patient) => (
              <div key={patient.id} className="p-4 hover:bg-gray-50 border-b border-gray-100 cursor-pointer transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-4">
                    {/* Patient Info */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <User className="w-4 h-4 text-gray-400" />
                        <div>
                          <h4 className="font-medium text-gray-900">{patient.name}</h4>
                          <p className="text-sm text-gray-600">{calculateAge(patient.dateOfBirth)} ans</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{patient.phone}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{patient.address}</span>
                      </div>
                    </div>

                    {/* Medical Info */}
                    <div className="space-y-2">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{patient.pathology}</p>
                        <p className="text-sm text-blue-700">{patient.careType}</p>
                      </div>
                      <p className="text-sm text-gray-600">Fréquence: {patient.frequency}</p>
                      <p className="text-sm text-gray-600">Médecin: {patient.doctor}</p>
                    </div>

                    {/* Schedule Info */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-sm text-gray-600">Dernière visite:</p>
                          <p className="text-sm font-medium text-gray-900">
                            {new Date(patient.lastVisit).toLocaleDateString('fr-FR')}
                          </p>
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-sm text-gray-600">Prochaine visite:</p>
                        <p className="text-sm font-medium text-green-700">
                          {new Date(patient.nextVisit).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Status & Actions */}
                  <div className="flex flex-col items-end gap-2 ml-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(patient.status)}`}>
                      {patient.status === 'active' ? 'Actif' : 'Inactif'}
                    </span>
                    
                    <div className="flex gap-2">
                      <button className="px-3 py-1 bg-blue-600 text-white text-xs rounded-md hover:bg-blue-700 transition-colors">
                        Dossier
                      </button>
                      <button className="px-3 py-1 bg-green-600 text-white text-xs rounded-md hover:bg-green-700 transition-colors">
                        Planifier
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientManagement;