import React from 'react';
import { TrendingUp, Users, Clock, Euro, Calendar, AlertTriangle } from 'lucide-react';
import StatsCard from './ui/StatsCard';
import RecentActivity from './ui/RecentActivity';
import UpcomingAppointments from './ui/UpcomingAppointments';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
          <p className="text-gray-600">Vue d'ensemble de votre activité</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">Aujourd'hui</p>
          <p className="text-lg font-semibold text-gray-900">
            {new Date().toLocaleDateString('fr-FR', { 
              weekday: 'long', 
              day: 'numeric', 
              month: 'long' 
            })}
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="CA Aujourd'hui"
          value="245,80 €"
          change="+12%"
          icon={Euro}
          trend="up"
          color="green"
        />
        <StatsCard
          title="Patients vus"
          value="12"
          change="14 prévus"
          icon={Users}
          color="blue"
        />
        <StatsCard
          title="Temps tournée"
          value="6h 30m"
          change="Estimation"
          icon={Clock}
          color="purple"
        />
        <StatsCard
          title="Actes réalisés"
          value="18"
          change="+3 vs hier"
          icon={Calendar}
          trend="up"
          color="teal"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <UpcomingAppointments />
        </div>
        <div>
          <RecentActivity />
        </div>
      </div>

      {/* Quick Actions & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h3>
          <div className="space-y-3">
            <button className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Ajouter un patient
            </button>
            <button className="w-full bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium">
              Nouvelle transmission
            </button>
            <button className="w-full bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium">
              Calculer cotations
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            Alertes & Rappels
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg border border-amber-200">
              <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
              <div className="flex-1">
                <p className="font-medium text-amber-800">3 transmissions en attente</p>
                <p className="text-sm text-amber-600">À compléter avant 18h</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <p className="font-medium text-blue-800">Renouvellement ordonnance</p>
                <p className="text-sm text-blue-600">Mme Dubois - Prochaine visite</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;