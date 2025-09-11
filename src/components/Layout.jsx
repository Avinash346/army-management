import React, { useState } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'
import { 
  LayoutDashboard, 
  ShoppingCart, 
  ArrowRightLeft, 
  Users, 
  Shield,
  LogOut,
  Sun,
  Moon,
  X,
  Menu
} from 'lucide-react'

const SidebarContent = ({ navigation, location, user, onLogout, toggleTheme, isDarkMode }) => {
  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* Logo and title */}
      <div className="flex items-center h-16 flex-shrink-0 px-4 bg-gradient-to-r from-primary-600 to-secondary-600 dark:from-black-800 dark:to-secondary-800 shadow-glow animate-pulse-glow">
        <Shield className="h-8 w-8 text-white mr-3 animate-glow drop-shadow-lg" />
        <div className="flex-1">
          <h1 className="text-white text-lg font-bold animate-neon-flicker drop-shadow-lg">Military Assets</h1>
          <p className="text-primary-200 dark:text-secondary-300 text-xs animate-shimmer">Management System</p>
        </div>
        <button
          onClick={toggleTheme}
          className="ml-2 p-2 rounded-lg bg-primary-700 dark:bg-black-700 hover:bg-primary-600 dark:hover:bg-black-600 transition-colors duration-200"
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDarkMode ? (
            <Sun className="h-5 w-5 text-yellow-400" />
          ) : (
            <Moon className="h-5 w-5 text-primary-200" />
          )}
        </button>
      </div>
      
      {/* Navigation */}
      <nav className="mt-5 flex-1 px-2 bg-gradient-to-b from-pink-100 to-pink-200 dark:from-black-700 dark:to-black-800 space-y-1">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href || 
            (item.href !== '/' && location.pathname.startsWith(item.href))
          
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-all duration-300 transform hover:scale-105 ${
                isActive
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-glow'
                  : 'text-black-600 dark:text-black-300 hover:bg-gradient-to-r hover:from-primary-400 hover:to-primary-500 hover:text-white'
              }`}
            >
              <item.icon
                className={`${
                  isActive ? 'text-white animate-pulse' : 'text-black-600 dark:text-black-300 group-hover:text-white'
                } mr-3 flex-shrink-0 h-6 w-6 transition-all duration-300`}
              />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* User info and logout */}
      <div className="flex-shrink-0 flex border-t border-primary-300 dark:border-black-600 p-4 bg-gradient-to-r from-pink-50 to-pink-100 dark:from-black-800 dark:to-black-900">
        <div className="flex items-center w-full">
          <div className="flex-shrink-0">
            <div className="h-12 w-12 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 flex items-center justify-center shadow-glow animate-pulse">
              <span className="text-sm font-bold text-white">
                {user?.name?.charAt(0) || 'U'}
              </span>
            </div>
          </div>
          <div className="ml-3 flex-1">
            <p className="text-sm font-medium text-black-800 dark:text-white bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">{user?.name}</p>
            <p className="text-xs text-black-600 dark:text-black-300 capitalize">
              {user?.role?.replace('_', ' ')}
            </p>
          </div>
          <button
            onClick={onLogout}
            className="ml-3 flex-shrink-0 p-2 rounded-lg bg-gradient-to-r from-danger-500 to-danger-600 text-white hover:from-danger-600 hover:to-danger-700 transition-all duration-300 transform hover:scale-110 shadow-lg"
            title="Logout"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

const Layout = () => {
  const { user, logout } = useAuth()
  const { isDarkMode, toggleTheme } = useTheme()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Purchases', href: '/purchases', icon: ShoppingCart },
    { name: 'Transfers', href: '/transfers', icon: ArrowRightLeft },
    { name: 'Assignments', href: '/assignments', icon: Users },
  ]

  const handleLogout = () => {
    logout()
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 flex z-40 md:hidden ${sidebarOpen ? '' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
        <div className="relative flex-1 flex flex-col max-w-xs w-full bg-military-800">
          <div className="absolute top-0 right-0 -mr-12 pt-2">
            <button
              className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-6 w-6 text-white" />
            </button>
          </div>
          <SidebarContent 
            navigation={navigation} 
            location={location} 
            user={user} 
            onLogout={handleLogout}
            toggleTheme={toggleTheme}
            isDarkMode={isDarkMode}
          />
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden md:flex md:flex-shrink-0">
        <div className="flex flex-col w-64">
          <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
            <SidebarContent 
              navigation={navigation} 
              location={location} 
              user={user} 
              onLogout={logout}
              toggleTheme={toggleTheme}
              isDarkMode={isDarkMode}
            />
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col w-0 flex-1 overflow-hidden">
        {/* Top bar */}
        <div className="relative z-10 flex-shrink-0 flex h-16 bg-gradient-to-r from-primary-200 to-secondary-200 dark:from-black-800 dark:to-secondary-800 shadow-neon-blue animate-shimmer">
          <button
            className="px-4 border-r border-primary-300 dark:border-secondary-600 text-primary-700 dark:text-secondary-300 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500 md:hidden hover:bg-primary-300 dark:hover:bg-secondary-700 transition-all duration-300"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6 animate-pulse" />
          </button>

          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
            <div className="flex flex-1"></div>
            <div className="flex items-center gap-x-4 lg:gap-x-6">
              {/* Mobile theme toggle */}
              <button
                onClick={toggleTheme}
                className="md:hidden p-2 rounded-lg bg-primary-600 dark:bg-black-700 hover:bg-primary-700 dark:hover:bg-black-600 transition-colors duration-200 shadow-lg"
                title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {isDarkMode ? (
                  <Sun className="h-5 w-5 text-yellow-400" />
                ) : (
                  <Moon className="h-5 w-5 text-white" />
                )}
              </button>
              
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 flex items-center justify-center animate-pulse">
                  <span className="text-xs font-bold text-white">
                    {user?.name?.charAt(0) || 'U'}
                  </span>
                </div>
                <div className="hidden sm:block">
                  <span className="text-sm font-semibold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
                    Welcome, {user?.name}
                  </span>
                  <p className="text-xs text-black-600 dark:text-black-300 capitalize">
                    {user?.role?.replace('_', ' ')} • {user?.base}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 relative bg-pink-25 dark:bg-black-900">
          <div className="py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              <div className="animate-fade-in">
                <Outlet />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Layout
