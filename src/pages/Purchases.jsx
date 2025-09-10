import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Search, Filter, Edit, Trash2, Package } from 'lucide-react'
import { purchaseService } from '../services/purchaseService'

const Purchases = () => {
  const queryClient = useQueryClient()
  const [showModal, setShowModal] = useState(false)
  const [editingPurchase, setEditingPurchase] = useState(null)
  const [filters, setFilters] = useState({
    search: '',
    dateFrom: '',
    dateTo: '',
    equipmentType: 'all',
    base: 'all'
  })

  const { data: purchasesData, isLoading } = useQuery({
    queryKey: ['purchases', filters],
    queryFn: () => purchaseService.getPurchases(filters)
  })

  const purchases = purchasesData?.data || []

  const createMutation = useMutation({
    mutationFn: purchaseService.createPurchase,
    onSuccess: () => {
      queryClient.invalidateQueries(['purchases'])
      setShowModal(false)
      setEditingPurchase(null)
    }
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => purchaseService.updatePurchase(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['purchases'])
      setShowModal(false)
      setEditingPurchase(null)
    }
  })

  const deleteMutation = useMutation({
    mutationFn: purchaseService.deletePurchase,
    onSuccess: () => {
      queryClient.invalidateQueries(['purchases'])
    },
    onError: (error) => {
      console.error('Delete error:', error)
      alert(error.response?.data?.message || 'Failed to delete purchase')
    }
  })

  const handleEdit = (purchase) => {
    setEditingPurchase(purchase)
    setShowModal(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this purchase?')) {
      deleteMutation.mutate(id)
    }
  }

  const PurchaseModal = ({ isOpen, onClose, purchase }) => {
    const [formData, setFormData] = useState({
      equipmentType: purchase?.equipmentType || '',
      itemName: purchase?.itemName || '',
      quantity: purchase?.quantity || '',
      unitPrice: purchase?.unitPrice || '',
      supplier: purchase?.supplier || '',
      purchaseDate: purchase?.purchaseDate || new Date().toISOString().split('T')[0],
      base: purchase?.base || '',
      description: purchase?.description || ''
    })

    if (!isOpen) return null

    const handleSubmit = (e) => {
      e.preventDefault()
      if (purchase) {
        updateMutation.mutate({ id: purchase._id, data: formData })
      } else {
        createMutation.mutate(formData)
      }
    }

    return (
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
        <div className="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {purchase ? 'Edit Purchase' : 'New Purchase'}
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
                <label className="block text-sm font-medium text-gray-700">Unit Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.unitPrice}
                  onChange={(e) => setFormData({...formData, unitPrice: e.target.value})}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Supplier</label>
                <input
                  type="text"
                  value={formData.supplier}
                  onChange={(e) => setFormData({...formData, supplier: e.target.value})}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Purchase Date</label>
                <input
                  type="date"
                  value={formData.purchaseDate}
                  onChange={(e) => setFormData({...formData, purchaseDate: e.target.value})}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Base</label>
                <select
                  value={formData.base}
                  onChange={(e) => setFormData({...formData, base: e.target.value})}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
                  required
                >
                  <option value="">Select Base</option>
                  <option value="base1">Base Alpha</option>
                  <option value="base2">Base Bravo</option>
                  <option value="base3">Base Charlie</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows={3}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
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
            Purchases
          </h2>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4">
          <button
            onClick={() => setShowModal(true)}
            className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-military-600 hover:bg-military-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-military-500"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Purchase
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search purchases..."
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
            <input
              type="date"
              value={filters.dateFrom}
              onChange={(e) => setFilters({...filters, dateFrom: e.target.value})}
              className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
              placeholder="From Date"
            />
          </div>
          <div>
            <input
              type="date"
              value={filters.dateTo}
              onChange={(e) => setFilters({...filters, dateTo: e.target.value})}
              className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
              placeholder="To Date"
            />
          </div>
        </div>
      </div>

      {/* Purchases Table */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        {isLoading ? (
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-military-600"></div>
          </div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {purchases?.map((purchase) => (
              <li key={purchase._id}>
                <div className="px-4 py-4 flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      <div className="h-10 w-10 rounded-full bg-military-100 flex items-center justify-center">
                        <Package className="h-5 w-5 text-military-600" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <div className="flex items-center">
                        <div className="text-sm font-medium text-gray-900">
                          {purchase.itemName}
                        </div>
                        <div className="ml-2 flex-shrink-0 flex">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            {purchase.equipmentType}
                          </span>
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">
                        Qty: {purchase.quantity} | ${purchase.unitPrice} each | {purchase.supplier}
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(purchase.purchaseDate).toLocaleDateString()} | {purchase.base}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-sm font-medium text-gray-900">
                      ${(purchase.quantity * purchase.unitPrice).toFixed(2)}
                    </div>
                    <button
                      onClick={() => handleEdit(purchase)}
                      className="text-military-600 hover:text-military-900"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(purchase._id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </li>
            )) || (
              <li className="px-4 py-8 text-center text-gray-500">
                No purchases found
              </li>
            )}
          </ul>
        )}
      </div>

      <PurchaseModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false)
          setEditingPurchase(null)
        }}
        purchase={editingPurchase}
      />
    </div>
  )
}

export default Purchases
