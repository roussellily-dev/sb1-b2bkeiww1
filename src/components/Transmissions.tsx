import React, { useState } from 'react';
import { MessageSquare, Plus, Search, Filter, User, Clock, AlertTriangle } from 'lucide-react';

const Transmissions: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const transmissions = [
    {
      id: '1',
      patient: 'Dubois Marie',
      author: 'Marie Jeanne',
      date: '2024-01-15T14:30:00',
      type: 'observation',
      priority: 'normal',
      title: 'Glycémie élevée',
      content: 'Glycémie à jeun à 1.8g/L ce matin. Patiente rapporte avoir mangé des fruits hier soir. Injection insuline rapide effectuée. À surveiller demain matin.',
      careType: 'Injection insuline',
      read: false
    },
    {
      id: '2',
      patient: 'Martin Pierre',
      author: 'Sophie Martin',
      date: '2024-01-15T11:45:00',
      type: 'evolution',
      priority: 'high',
      title: 'Évolution positive plaie',
      content: 'Plaie en voie de cicatrisation. Bourgeonnement correct, pas de signes d\'infection. Réduction de 20% de la surface. Pansement hydrocellulaire maintenu.',
      careType: 'Pansement complexe',
      read: true
    },
    {
      id: '3',
      patient: 'Petit Sophie',
      author: 'Pierre Dubois',
      date: '2024-01-15T09:15:00',
      type: 'incident',
      priority: 'urgent',
      title: 'Chute domicile',
      content: 'Patiente trouvée au sol dans sa cuisine. Pas de perte de connaissance. Hématome au niveau du genou droit. Famille prévenue. Médecin traitant contacté.',
      careType: 'Toilette + surveillance',
      read: false
    },
    {
      id: '4',
      patient: 'Durand Jean',
      author: 'Marie Jeanne',
      date: '2024-01-14T16:20:00',
      type: 'medication',
      priority: 'normal',
      title: 'Changement posologie',
      content: 'Nouvelle ordonnance reçue du Dr Martin. Modification posologie antihypertenseur : Amlodipine 5mg -> 10mg. Explication donnée au patient.',
      careType: 'Distribution médicaments',
      read: true
    },
    {
      id: '5',
      patient: 'Dubois Marie',
      author: 'Julie Lefebvre',
      date: '2024-01-14T08:45:00',
      type: 'family',
      priority: 'low',
      title: 'Visite famille',
      content: 'Fille présente lors du soin. Questions sur l\'évolution du diabète. Explications données sur l\'importance de l\'observance du régime.',
      careType: 'Injection insuline',
      read: true
    }
  ];

  const filteredTransmissions = transmissions.filter(transmission => {
    const matchesSearch = transmission.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transmission.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transmission.content.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = selectedFilter === 'all' || 
                         (selectedFilter === 'unread' && !transmission.read) ||
                         (selectedFilter === 'urgent' && transmission.priority === 'urgent') ||
                         transmission.priority === selectedFilter;
    
    return matchesSearch && matchesFilter;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'normal':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'low':
        return 'bg-gray-100 text-gray-800 border-gray-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'incident':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <MessageSquare className="w-4 h-4" />;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString('fr-FR'),
      time: date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    };
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Transmissions</h1>
          <p className="text-gray-600">Suivi des observations et communications patients</p>
        </div>
        
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4" />
          <span className="font-medium">Nouvelle transmission</span>
        </button>
      </div>

      {/* Stats & Filters */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <p className="text-sm text-gray-600">Total</p>
            <p className="text-2xl font-bold text-gray-900">{transmissions.length}</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <p className="text-sm text-gray-600">Non lues</p>
            <p className="text-2xl font-bold text-red-600">{transmissions.filter(t => !t.read).length}</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <p className="text-sm text-gray-600">Urgentes</p>
            <p className="text-2xl font-bold text-orange-600">{transmissions.filter(t => t.priority === 'urgent').length}</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <p className="text-sm text-gray-600">Aujourd'hui</p>
            <p className="text-2xl font-bold text-blue-600">3</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">Toutes les transmissions</option>
              <option value="unread">Non lues</option>
              <option value="urgent">Urgentes</option>
              <option value="high">Priorité haute</option>
              <option value="normal">Priorité normale</option>
              <option value="low">Priorité basse</option>
            </select>
          </div>
        </div>
      </div>

      {/* Transmissions List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Transmissions ({filteredTransmissions.length})
          </h3>
        </div>

        <div className="divide-y divide-gray-100">
          {filteredTransmissions.map((transmission) => {
            const { date, time } = formatDate(transmission.date);
            
            return (
              <div key={transmission.id} className={`p-6 hover:bg-gray-50 cursor-pointer transition-colors ${!transmission.read ? 'bg-blue-50' : ''}`}>
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg ${getPriorityColor(transmission.priority)}`}>
                    {getTypeIcon(transmission.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="font-semibold text-gray-900">{transmission.title}</h4>
                          {!transmission.read && (
                            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                          <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            <span>{transmission.patient}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{date} à {time}</span>
                          </div>
                          <span className="text-blue-600">{transmission.careType}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 ml-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(transmission.priority)}`}>
                          {transmission.priority === 'urgent' ? 'Urgent' :
                           transmission.priority === 'high' ? 'Priorité haute' :
                           transmission.priority === 'normal' ? 'Normal' : 'Priorité basse'}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 text-sm mb-2">{transmission.content}</p>
                    
                    <p className="text-xs text-gray-500">
                      Par {transmission.author}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Transmissions;