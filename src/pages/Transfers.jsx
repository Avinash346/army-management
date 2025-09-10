import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Search, ArrowRight, Edit, Trash2, ArrowRightLeft } from 'lucide-react'
import { transferService } from '../services/transferService'

const Transfers = () => {
  const queryClient = useQueryClient()
  const [showModal, setShowModal] = useState(false)
  const [editingTransfer, setEditingTransfer] = useState(null)
  const [filters, setFilters] = useState({
    search: '',
    dateFrom: '',
    dateTo: '',
    equipmentType: 'all',
    fromBase: 'all',
    toBase: 'all',
    status: 'all'
  })

  const { data: transfersData, isLoading } = useQuery({
    queryKey: ['transfers', filters],
    queryFn: () => transferService.getTransfers(filters)
  })

  const transfers = transfersData?.data || []

  const createMutation = useMutation({
    mutationFn: transferService.createTransfer,
    onSuccess: () => {
      queryClient.invalidateQueries(['transfers'])
      setShowModal(false)
      setEditingTransfer(null)
    }
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => transferService.updateTransfer(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['transfers'])
      setShowModal(false)
      setEditingTransfer(null)
    }
  })

  const deleteMutation = useMutation({
    mutationFn: transferService.deleteTransfer,
    onSuccess: () => {
      queryClient.invalidateQueries(['transfers'])
    },
    onError: (error) => {
      console.error('Delete error:', error)
      alert(error.response?.data?.message || 'Failed to delete transfer')
    }
  })

  const handleEdit = (transfer) => {
    setEditingTransfer(transfer)
    setShowModal(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this transfer?')) {
      deleteMutation.mutate(id)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'in_transit': return 'bg-blue-100 text-blue-800'
      case 'completed': return 'bg-green-100 text-green-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const TransferModal = ({ isOpen, onClose, transfer }) => {
    const [formData, setFormData] = useState({
      equipmentType: transfer?.equipmentType || '',
      itemName: transfer?.itemName || '',
      quantity: transfer?.quantity || '',
      fromBase: transfer?.fromBase || '',
      toBase: transfer?.toBase || '',
      transferDate: transfer?.transferDate || new Date().toISOString().split('T')[0],
      status: transfer?.status || 'pending',
      reason: transfer?.reason || '',
      notes: transfer?.notes || ''
    })

    if (!isOpen) return null

    const handleSubmit = (e) => {
      e.preventDefault()
      if (transfer) {
        updateMutation.mutate({ id: transfer._id, data: formData })
      } else {
        createMutation.mutate(formData)
      }
    }

    return (
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
        <div className="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {transfer ? 'Edit Transfer' : 'New Transfer'}
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Equipment Type</label>
                <select
                  value={formData.equipmentType}
                  onChange={(e) => setFormData({...formData, equipmentType: e.target.value})}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
                  required
                >
                  <option value="">Select Type</option>
                  <option value="vehicles">Vehicles</option>
                  <option value="weapons">Weapons</option>
                  <option value="ammunition">Ammunition</option>
                  <option value="communication">Communication</option>
                  <option value="medical">Medical</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Item Name</label>
                <input
                  type="text"
                  value={formData.itemName}
                  onChange={(e) => setFormData({...formData, itemName: e.target.value})}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Quantity</label>
                <input
                  type="number"
                  value={formData.quantity}
                  onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">From Base</label>
                <select
                  value={formData.fromBase}
                  onChange={(e) => setFormData({...formData, fromBase: e.target.value})}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
                  required
                >
                  <option value="">Select Base</option>
                  <option value="base1">Base Alpha</option>
                  <option value="base2">Base Bravo</option>
                  <option value="base3">Base Charlie</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">To Base</label>
                <select
                  value={formData.toBase}
                  onChange={(e) => setFormData({...formData, toBase: e.target.value})}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
                  required
                >
                  <option value="">Select Base</option>
                  <option value="base1">Base Alpha</option>
                  <option value="base2">Base Bravo</option>
                  <option value="base3">Base Charlie</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Transfer Date</label>
                <input
                  type="date"
                  value={formData.transferDate}
                  onChange={(e) => setFormData({...formData, transferDate: e.target.value})}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
                  required
                >
                  <option value="pending">Pending</option>
                  <option value="in_transit">In Transit</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Reason</label>
                <input
                  type="text"
                  value={formData.reason}
                  onChange={(e) => setFormData({...formData, reason: e.target.value})}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
                  placeholder="e.g., Operational requirement"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                rows={3}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
                placeholder="Additional notes or instructions"
              />
            </div>
            
            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={createMutation.isLoading || updateMutation.isLoading}
                className="px-4 py-2 bg-military-600 text-white rounded-md hover:bg-military-700 disabled:opacity-50"
              >
                {createMutation.isLoading || updateMutation.isLoading ? 'Saving...' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Asset Transfers
          </h2>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4">
          <button
            onClick={() => setShowModal(true)}
            className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-military-600 hover:bg-military-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-military-500"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Transfer
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search transfers..."
                value={filters.search}
                onChange={(e) => setFilters({...filters, search: e.target.value})}
                className="pl-10 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
              />
            </div>
          </div>
          <div>
            <select
              value={filters.equipmentType}
              onChange={(e) => setFilters({...filters, equipmentType: e.target.value})}
              className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
            >
              <option value="all">All Equipment</option>
              <option value="vehicles">Vehicles</option>
              <option value="weapons">Weapons</option>
              <option value="ammunition">Ammunition</option>
              <option value="communication">Communication</option>
            </select>
          </div>
          <div>
            <select
              value={filters.fromBase}
              onChange={(e) => setFilters({...filters, fromBase: e.target.value})}
              className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
            >
              <option value="all">From All Bases</option>
              <option value="base1">Base Alpha</option>
              <option value="base2">Base Bravo</option>
              <option value="base3">Base Charlie</option>
            </select>
          </div>
          <div>
            <select
              value={filters.toBase}
              onChange={(e) => setFilters({...filters, toBase: e.target.value})}
              className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
            >
              <option value="all">To All Bases</option>
              <option value="base1">Base Alpha</option>
              <option value="base2">Base Bravo</option>
              <option value="base3">Base Charlie</option>
            </select>
          </div>
          <div>
            <select
              value={filters.status}
              onChange={(e) => setFilters({...filters, status: e.target.value})}
              className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in_transit">In Transit</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div>
            <input
              type="date"
              value={filters.dateFrom}
              onChange={(e) => setFilters({...filters, dateFrom: e.target.value})}
              className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
              placeholder="From Date"
            />
          </div>
        </div>
      </div>

      {/* Transfers Table */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        {isLoading ? (
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-military-600"></div>
          </div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {transfers?.map((transfer) => (
              <li key={transfer._id}>
                <div className="px-4 py-4 flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      <div className="h-10 w-10 rounded-full bg-military-100 flex items-center justify-center">
                        <ArrowRightLeft className="h-5 w-5 text-military-600" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <div className="flex items-center">
                        <div className="text-sm font-medium text-gray-900">
                          {transfer.itemName}
                        </div>
                        <div className="ml-2 flex-shrink-0 flex">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                            {transfer.equipmentType}
                          </span>
                        </div>
                        <div className="ml-2 flex-shrink-0 flex">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(transfer.status)}`}>
                            {transfer.status.replace('_', ' ')}
                          </span>
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">
                        Qty: {transfer.quantity} | {transfer.reason}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <span>{transfer.fromBase}</span>
                        <ArrowRight className="h-4 w-4 mx-2" />
                        <span>{transfer.toBase}</span>
                        <span className="ml-4">{new Date(transfer.transferDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleEdit(transfer)}
                      className="text-military-600 hover:text-military-900"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(transfer._id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </li>
            )) || (
              <li className="px-4 py-8 text-center text-gray-500">
                No transfers found
              </li>
            )}
          </ul>
        )}
      </div>

      <TransferModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false)
          setEditingTransfer(null)
        }}
        transfer={editingTransfer}
      />
    </div>
  )
}

export default Transfers
