import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Search, User, Package, Edit, Trash2, Users } from 'lucide-react'
import { assignmentService } from '../services/assignmentService'

const Assignments = () => {
  const queryClient = useQueryClient()
  const [showModal, setShowModal] = useState(false)
  const [editingAssignment, setEditingAssignment] = useState(null)
  const [activeTab, setActiveTab] = useState('assignments')
  const [filters, setFilters] = useState({
    search: '',
    dateFrom: '',
    dateTo: '',
    equipmentType: 'all',
    base: 'all',
    status: 'all'
  })

  const { data: assignmentsData, isLoading: assignmentsLoading } = useQuery({
    queryKey: ['assignments', filters],
    queryFn: () => assignmentService.getAssignments(filters),
    enabled: activeTab === 'assignments'
  })

  const { data: expendituresData, isLoading: expendituresLoading } = useQuery({
    queryKey: ['expenditures', filters],
    queryFn: () => assignmentService.getExpenditures(filters),
    enabled: activeTab === 'expenditures'
  })

  const assignments = assignmentsData?.data || []
  const expenditures = expendituresData?.data || []

  const createMutation = useMutation({
    mutationFn: activeTab === 'assignments' 
      ? assignmentService.createAssignment 
      : assignmentService.createExpenditure,
    onSuccess: () => {
      queryClient.invalidateQueries([activeTab])
      setShowModal(false)
      setEditingAssignment(null)
    }
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => activeTab === 'assignments'
      ? assignmentService.updateAssignment(id, data)
      : assignmentService.updateExpenditure(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries([activeTab])
      setShowModal(false)
      setEditingAssignment(null)
    }
  })

  const deleteMutation = useMutation({
    mutationFn: activeTab === 'assignments'
      ? assignmentService.deleteAssignment
      : assignmentService.deleteExpenditure,
    onSuccess: () => {
      queryClient.invalidateQueries([activeTab])
    },
    onError: (error) => {
      console.error('Delete error:', error)
      alert(error.response?.data?.message || `Failed to delete ${activeTab.slice(0, -1)}`)
    }
  })

  const handleEdit = (item) => {
    setEditingAssignment(item)
    setShowModal(true)
  }

  const handleDelete = (id) => {
    if (window.confirm(`Are you sure you want to delete this ${activeTab.slice(0, -1)}?`)) {
      deleteMutation.mutate(id)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'assigned': return 'bg-blue-100 text-blue-800'
      case 'returned': return 'bg-green-100 text-green-800'
      case 'lost': return 'bg-red-100 text-red-800'
      case 'damaged': return 'bg-yellow-100 text-yellow-800'
      case 'expended': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const AssignmentModal = ({ isOpen, onClose, assignment }) => {
    const [formData, setFormData] = useState({
      equipmentType: assignment?.equipmentType || '',
      itemName: assignment?.itemName || '',
      quantity: assignment?.quantity || '',
      assignedTo: assignment?.assignedTo || '',
      assignedBy: assignment?.assignedBy || '',
      assignmentDate: assignment?.assignmentDate || new Date().toISOString().split('T')[0],
      expectedReturnDate: assignment?.expectedReturnDate || '',
      status: assignment?.status || 'assigned',
      base: assignment?.base || '',
      purpose: assignment?.purpose || '',
      notes: assignment?.notes || ''
    })

    if (!isOpen) return null

    const handleSubmit = (e) => {
      e.preventDefault()
      if (assignment) {
        updateMutation.mutate({ id: assignment._id, data: formData })
      } else {
        createMutation.mutate(formData)
      }
    }

    return (
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
        <div className="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {assignment ? `Edit ${activeTab.slice(0, -1)}` : `New ${activeTab.slice(0, -1)}`}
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
                <label className="block text-sm font-medium text-gray-700">
                  {activeTab === 'assignments' ? 'Assigned To' : 'Used By'}
                </label>
                <input
                  type="text"
                  value={formData.assignedTo}
                  onChange={(e) => setFormData({...formData, assignedTo: e.target.value})}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
                  placeholder="Personnel name or unit"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  {activeTab === 'assignments' ? 'Assigned By' : 'Authorized By'}
                </label>
                <input
                  type="text"
                  value={formData.assignedBy}
                  onChange={(e) => setFormData({...formData, assignedBy: e.target.value})}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  {activeTab === 'assignments' ? 'Assignment Date' : 'Expenditure Date'}
                </label>
                <input
                  type="date"
                  value={formData.assignmentDate}
                  onChange={(e) => setFormData({...formData, assignmentDate: e.target.value})}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
                  required
                />
              </div>
              
              {activeTab === 'assignments' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">Expected Return Date</label>
                  <input
                    type="date"
                    value={formData.expectedReturnDate}
                    onChange={(e) => setFormData({...formData, expectedReturnDate: e.target.value})}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
                  />
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
                  required
                >
                  {activeTab === 'assignments' ? (
                    <>
                      <option value="assigned">Assigned</option>
                      <option value="returned">Returned</option>
                      <option value="lost">Lost</option>
                      <option value="damaged">Damaged</option>
                    </>
                  ) : (
                    <>
                      <option value="expended">Expended</option>
                      <option value="consumed">Consumed</option>
                      <option value="destroyed">Destroyed</option>
                    </>
                  )}
                </select>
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
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Purpose</label>
                <input
                  type="text"
                  value={formData.purpose}
                  onChange={(e) => setFormData({...formData, purpose: e.target.value})}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
                  placeholder="e.g., Training exercise, Mission"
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
                placeholder="Additional notes or conditions"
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

  const currentData = activeTab === 'assignments' ? assignments : expenditures
  const isLoading = activeTab === 'assignments' ? assignmentsLoading : expendituresLoading

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Assignments & Expenditures
          </h2>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4">
          <button
            onClick={() => setShowModal(true)}
            className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-military-600 hover:bg-military-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-military-500"
          >
            <Plus className="h-4 w-4 mr-2" />
            New {activeTab.slice(0, -1)}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('assignments')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'assignments'
                ? 'border-military-500 text-military-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Users className="h-5 w-5 inline mr-2" />
            Assignments
          </button>
          <button
            onClick={() => setActiveTab('expenditures')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'expenditures'
                ? 'border-military-500 text-military-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Package className="h-5 w-5 inline mr-2" />
            Expenditures
          </button>
        </nav>
      </div>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder={`Search ${activeTab}...`}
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
              value={filters.base}
              onChange={(e) => setFilters({...filters, base: e.target.value})}
              className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-military-500 focus:border-military-500"
            >
              <option value="all">All Bases</option>
              <option value="base1">Base Alpha</option>
              <option value="base2">Base Bravo</option>
              <option value="base3">Base Charlie</option>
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

      {/* Data Table */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        {isLoading ? (
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-military-600"></div>
          </div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {currentData?.map((item) => (
              <li key={item._id}>
                <div className="px-4 py-4 flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      <div className="h-10 w-10 rounded-full bg-military-100 flex items-center justify-center">
                        {activeTab === 'assignments' ? (
                          <User className="h-5 w-5 text-military-600" />
                        ) : (
                          <Package className="h-5 w-5 text-military-600" />
                        )}
                      </div>
                    </div>
                    <div className="ml-4">
                      <div className="flex items-center">
                        <div className="text-sm font-medium text-gray-900">
                          {item.itemName}
                        </div>
                        <div className="ml-2 flex-shrink-0 flex">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                            {item.equipmentType}
                          </span>
                        </div>
                        <div className="ml-2 flex-shrink-0 flex">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(item.status)}`}>
                            {item.status}
                          </span>
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">
                        Qty: {item.quantity} | {activeTab === 'assignments' ? 'Assigned to' : 'Used by'}: {item.assignedTo}
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(item.assignmentDate).toLocaleDateString()} | {item.base} | {item.purpose}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="text-military-600 hover:text-military-900"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </li>
            )) || (
              <li className="px-4 py-8 text-center text-gray-500">
                No {activeTab} found
              </li>
            )}
          </ul>
        )}
      </div>

      <AssignmentModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false)
          setEditingAssignment(null)
        }}
        assignment={editingAssignment}
      />
    </div>
  )
}

export default Assignments
