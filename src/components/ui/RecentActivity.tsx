import React from 'react';
import { CheckCircle, MessageSquare, Calculator, Clock } from 'lucide-react';

const RecentActivity: React.FC = () => {
  const activities = [
    {
      id: 1,
      type: 'care_completed',
      title: 'Soin terminé',
      description: 'Injection insuline - Mme Dubois',
      time: '8:45',
      icon: CheckCircle,
      color: 'text-green-600'
    },
    {
      id: 2,
      type: 'transmission',
      title: 'Transmission ajoutée',
      description: 'Glycémie élevée - surveillance',
      time: '8:50',
      icon: MessageSquare,
      color: 'text-blue-600'
    },
    {
      id: 3,
      type: 'billing',
      title: 'Cotation effectuée',
      description: 'AMI 4 - 26,25 €',
      time: '8:52',
      icon: Calculator,
      color: 'text-purple-600'
    },
    {
      id: 4,
      type: 'care_completed',
      title: 'Soin terminé',
      description: 'Pansement - M. Martin',
      time: '9:30',
      icon: CheckCircle,
      color: 'text-green-600'
    },
    {
      id: 5,
      type: 'delay',
      title: 'Retard signalé',
      description: '15 min - Embouteillages',
      time: '9:45',
      icon: Clock,
      color: 'text-amber-600'
    }
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Activité récente</h3>
      
      <div className="space-y-4">
        {activities.map((activity) => {
          const Icon = activity.icon;
          return (
            <div key={activity.id} className="flex items-start gap-3">
              <div className={`p-2 rounded-full bg-gray-50 ${activity.color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 text-sm">{activity.title}</p>
                <p className="text-sm text-gray-600 truncate">{activity.description}</p>
              </div>
              <span className="text-xs text-gray-500 whitespace-nowrap">{activity.time}</span>
            </div>
          );
        })}
      </div>
      
      <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
        Voir toute l'activité
      </button>
    </div>
  );
};

export default RecentActivity;