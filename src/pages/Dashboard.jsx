import React, { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { 
  Package, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  DollarSign,
  Activity,
  Eye,
  Calendar,
  MapPin,
  Filter,
  ArrowUpDown,
  Wrench
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { dashboardService } from '../services/dashboardService'

const Dashboard = () => {
  const [filters, setFilters] = useState({
    dateRange: '30',
    base: 'all',
    equipmentType: 'all'
  })

  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ['dashboard', filters],
    queryFn: () => dashboardService.getDashboardData(filters)
  })

  const metrics = dashboardData?.metrics || {
    openingBalance: 0,
    closingBalance: 0,
    netMovement: 0,
    assigned: 0,
    expended: 0,
    purchases: 0,
    transferIn: 0,
    transferOut: 0
  }

  const MetricCard = ({ title, value, icon: Icon, trend, color = "blue" }) => (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <Icon className={`h-6 w-6 text-${color}-600`} />
          </div>
          <div className="ml-5 w-0 flex-1">
            <dl>
              <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
              <dd className="flex items-baseline">
                <div className="text-2xl font-semibold text-gray-900">{value}</div>
                {trend && (
                  <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                    trend > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {trend > 0 ? (
                      <TrendingUp className="self-center flex-shrink-0 h-4 w-4" />
                    ) : (
                      <TrendingDown className="self-center flex-shrink-0 h-4 w-4" />
                    )}
                    <span className="ml-1">{Math.abs(trend)}%</span>
                  </div>
                )}
              </dd>
            </dl>
          </div>
        </div>
      </div>
    </div>
  )

  const NetMovementModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null

    return (
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
        <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
          <div className="mt-3">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Net Movement Breakdown</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="text-green-800 font-medium">Purchases</span>
                <span className="text-green-900 font-bold">+{metrics.purchases}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="text-blue-800 font-medium">Transfer In</span>
                <span className="text-blue-900 font-bold">+{metrics.transferIn}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                <span className="text-red-800 font-medium">Transfer Out</span>
                <span className="text-red-900 font-bold">-{metrics.transferOut}</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between items-center p-3 bg-gray-100 rounded-lg">
                  <span className="text-gray-800 font-bold">Net Movement</span>
                  <span className="text-gray-900 font-bold">{metrics.netMovement}</span>
                </div>
              </div>
            </div>
            <div className="flex justify-end space-x-3 mt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-military-600 text-white rounded-md hover:bg-military-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const [showNetMovementModal, setShowNetMovementModal] = useState(false)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-military-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Dashboard
          </h2>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <div className="relative group">
            <select
              value={filters.dateRange}
              onChange={(e) => setFilters({...filters, dateRange: e.target.value})}
              className="input-field pr-10 min-w-[140px] appearance-none cursor-pointer group-hover:shadow-lg"
            >
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
              <option value="365">Last year</option>
            </select>
            <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-secondary-400 pointer-events-none" />
          </div>
          
          <div className="relative group">
            <select
              value={filters.base}
              onChange={(e) => setFilters({...filters, base: e.target.value})}
              className="input-field pr-10 min-w-[140px] appearance-none cursor-pointer group-hover:shadow-lg"
            >
              <option value="all">All Bases</option>
              <option value="base1">Base Alpha</option>
              <option value="base2">Base Bravo</option>
              <option value="base3">Base Charlie</option>
            </select>
            <MapPin className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-secondary-400 pointer-events-none" />
          </div>
          
          <div className="relative group">
            <select
              value={filters.equipmentType}
              onChange={(e) => setFilters({...filters, equipmentType: e.target.value})}
              className="input-field pr-10 min-w-[140px] appearance-none cursor-pointer group-hover:shadow-lg"
            >
              <option value="all">All Equipment</option>
              <option value="vehicles">Vehicles</option>
              <option value="weapons">Weapons</option>
              <option value="ammunition">Ammunition</option>
              <option value="communication">Communication</option>
            </select>
            <Filter className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-secondary-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Opening Balance"
          value={metrics.openingBalance}
          icon={Package}
          color="blue"
        />
        <MetricCard
          title="Closing Balance"
          value={metrics.closingBalance}
          icon={Package}
          color="green"
        />
        <div 
          className="cursor-pointer transform hover:scale-105 transition-transform"
          onClick={() => setShowNetMovementModal(true)}
        >
          <MetricCard
            title="Net Movement"
            value={metrics.netMovement}
            icon={ArrowUpDown}
            color="purple"
          />
        </div>
        <MetricCard
          title="Assigned"
          value={metrics.assigned}
          icon={Wrench}
          color="orange"
        />
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <MetricCard
          title="Expended"
          value={metrics.expended}
          icon={TrendingDown}
          color="red"
        />
        <MetricCard
          title="Available"
          value={metrics.closingBalance - metrics.assigned}
          icon={Package}
          color="green"
        />
      </div>

      {/* Recent Activity */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Recent Activity
          </h3>
          <div className="space-y-3">
            {dashboardData?.recentActivity?.map((activity, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0">
                  {activity.type === 'purchase' && <Package className="h-5 w-5 text-green-600" />}
                  {activity.type === 'transfer' && <ArrowUpDown className="h-5 w-5 text-blue-600" />}
                  {activity.type === 'assignment' && <Wrench className="h-5 w-5 text-orange-600" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{activity.description}</p>
                  <p className="text-sm text-gray-500">{activity.timestamp}</p>
                </div>
              </div>
            )) || (
              <p className="text-gray-500 text-center py-4">No recent activity</p>
            )}
          </div>
        </div>
      </div>

      <NetMovementModal 
        isOpen={showNetMovementModal} 
        onClose={() => setShowNetMovementModal(false)} 
      />
    </div>
  )
}

export default Dashboard
