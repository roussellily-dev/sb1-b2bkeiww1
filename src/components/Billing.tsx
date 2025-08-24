import React, { useState } from 'react';
import { Calculator, Euro, TrendingUp, Download, Filter, Calendar } from 'lucide-react';

const Billing: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('today');
  const [selectedNurse, setSelectedNurse] = useState('all');

  const ngapCodes = [
    { code: 'AMI 1', description: 'Acte de base', amount: 23.00, count: 5 },
    { code: 'AMI 2', description: 'Acte intermédiaire', amount: 24.50, count: 8 },
    { code: 'AMI 4', description: 'Acte lourd', amount: 26.25, count: 12 },
    { code: 'AIS 1', description: 'Soins de base', amount: 18.00, count: 3 },
    { code: 'AIS 3', description: 'Soins complexes', amount: 20.50, count: 6 }
  ];

  const recentBilling = [
    {
      id: '1',
      date: '2024-01-15T09:30:00',
      patient: 'Dubois Marie',
      nurse: 'Marie Jeanne',
      careType: 'Injection insuline + glycémie',
      ngapCode: 'AMI 4',
      amount: 26.25,
      status: 'validated'
    },
    {
      id: '2',
      date: '2024-01-15T10:15:00',
      patient: 'Martin Pierre',
      nurse: 'Marie Jeanne',
      careType: 'Pansement plaie chronique',
      ngapCode: 'AMI 4',
      amount: 26.25,
      status: 'validated'
    },
    {
      id: '3',
      date: '2024-01-15T11:00:00',
      patient: 'Petit Sophie',
      nurse: 'Pierre Dubois',
      careType: 'Toilette complète + médicaments',
      ngapCode: 'AIS 3',
      amount: 20.50,
      status: 'pending'
    },
    {
      id: '4',
      date: '2024-01-15T14:30:00',
      patient: 'Durand Jean',
      nurse: 'Marie Jeanne',
      careType: 'Prélèvement sanguin',
      ngapCode: 'AMI 2',
      amount: 24.50,
      status: 'validated'
    }
  ];

  const totalAmount = ngapCodes.reduce((total, code) => total + (code.amount * code.count), 0);
  const totalActs = ngapCodes.reduce((total, code) => total + code.count, 0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'validated':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'pending':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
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
          <h1 className="text-2xl font-bold text-gray-900">Cotation & Chiffre d'affaires</h1>
          <p className="text-gray-600">Suivi des actes NGAP et calcul du CA</p>
        </div>
        
        <div className="flex items-center gap-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="today">Aujourd'hui</option>
            <option value="week">Cette semaine</option>
            <option value="month">Ce mois</option>
            <option value="quarter">Ce trimestre</option>
          </select>
          
          <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            <Download className="w-4 h-4" />
            <span className="font-medium">Exporter</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">CA Aujourd'hui</p>
              <p className="text-2xl font-bold text-green-600">{totalAmount.toFixed(2)} €</p>
              <p className="text-sm text-green-700 flex items-center gap-1 mt-1">
                <TrendingUp className="w-4 h-4" />
                +12% vs hier
              </p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg border border-green-200">
              <Euro className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Actes réalisés</p>
              <p className="text-2xl font-bold text-blue-600">{totalActs}</p>
              <p className="text-sm text-blue-700">Sur 16 prévus</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <Calculator className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">CA Semaine</p>
              <p className="text-2xl font-bold text-purple-600">1,247.50 €</p>
              <p className="text-sm text-purple-700">5 jours</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">CA Mois</p>
              <p className="text-2xl font-bold text-teal-600">4,832.75 €</p>
              <p className="text-sm text-teal-700">15 jours</p>
            </div>
            <div className="p-3 bg-teal-50 rounded-lg border border-teal-200">
              <TrendingUp className="w-6 h-6 text-teal-600" />
            </div>
          </div>
        </div>
      </div>

      {/* NGAP Codes Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Répartition par codes NGAP</h3>
          <p className="text-sm text-gray-600 mt-1">Détail des actes cotés aujourd'hui</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Code NGAP</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Tarif unitaire</th>
                <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
                <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {ngapCodes.map((code) => (
                <tr key={code.code} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-mono font-semibold text-gray-900">{code.code}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                    {code.description}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-gray-900">
                    {code.amount.toFixed(2)} €
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right font-semibold text-gray-900">
                    {code.count}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right font-semibold text-green-600">
                    {(code.amount * code.count).toFixed(2)} €
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-50">
              <tr>
                <th colSpan={3} className="px-6 py-4 text-left font-semibold text-gray-900">
                  Total général
                </th>
                <th className="px-6 py-4 text-right font-semibold text-gray-900">
                  {totalActs}
                </th>
                <th className="px-6 py-4 text-right font-semibold text-green-600">
                  {totalAmount.toFixed(2)} €
                </th>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Recent Billing */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Cotations récentes</h3>
            <div className="flex items-center gap-3">
              <select
                value={selectedNurse}
                onChange={(e) => setSelectedNurse(e.target.value)}
                className="text-sm px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">Tous les infirmiers</option>
                <option value="marie">Marie Jeanne</option>
                <option value="pierre">Pierre Dubois</option>
                <option value="sophie">Sophie Martin</option>
              </select>
            </div>
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          {recentBilling.map((billing) => {
            const { date, time } = formatDate(billing.date);
            
            return (
              <div key={billing.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-4">
                    <div>
                      <p className="font-medium text-gray-900">{billing.patient}</p>
                      <p className="text-sm text-gray-600">{billing.nurse}</p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-blue-700 font-medium">{billing.careType}</p>
                      <p className="text-sm text-gray-600">{date} à {time}</p>
                    </div>
                    
                    <div>
                      <span className="font-mono font-semibold text-gray-900">{billing.ngapCode}</span>
                      <p className="text-sm text-gray-600">Code NGAP</p>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-600">{billing.amount.toFixed(2)} €</p>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(billing.status)}`}>
                        {billing.status === 'validated' ? 'Validé' :
                         billing.status === 'pending' ? 'En attente' :
                         'Rejeté'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Export Actions */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Exportations et télétransmissions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center justify-center gap-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-200">
            <Download className="w-5 h-5 text-blue-600" />
            <div className="text-left">
              <div className="font-medium text-blue-900">Export SESAM-Vitale</div>
              <div className="text-sm text-blue-700">Télétransmission CPAM</div>
            </div>
          </button>
          
          <button className="flex items-center justify-center gap-3 p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors border border-green-200">
            <Download className="w-5 h-5 text-green-600" />
            <div className="text-left">
              <div className="font-medium text-green-900">Export comptable</div>
              <div className="text-sm text-green-700">Fichier Excel/CSV</div>
            </div>
          </button>
          
          <button className="flex items-center justify-center gap-3 p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors border border-purple-200">
            <Calculator className="w-5 h-5 text-purple-600" />
            <div className="text-left">
              <div className="font-medium text-purple-900">Rapport mensuel</div>
              <div className="text-sm text-purple-700">Synthèse activité</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Billing;