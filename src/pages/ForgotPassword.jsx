import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, ArrowLeft, Send, CheckCircle, AlertCircle } from 'lucide-react'
import axios from 'axios'
import '../styles/military-backgrounds.css'

const ForgotPassword = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await axios.post('http://localhost:5001/api/auth/forgot-password', {
        email
      })

      if (response.data.success) {
        setSuccess(true)
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send reset request')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden military-forgot-bg">
        {/* Animated Military Elements */}
        <div className="fighter-jet military-element" style={{top: '20%', right: '20%'}}></div>
        <div className="tank military-element" style={{bottom: '30%', left: '20%'}}></div>
        
        <div className="max-w-md w-full space-y-8 relative z-10">
          <div className="glass-effect rounded-2xl p-8 text-center">
            <div className="mx-auto h-16 w-16 bg-gradient-to-r from-success-500 to-success-600 rounded-xl flex items-center justify-center mb-6">
              <CheckCircle className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">
              Request Sent Successfully
            </h2>
            <p className="text-gray-300 mb-6">
              Your password reset request has been sent to the administrator at{' '}
              <span className="font-semibold text-green-400">mail2avinashkumar1@gmail.com</span>.
              You will be contacted shortly with further instructions.
            </p>
            <Link
              to="/login"
              className="inline-flex items-center justify-center w-full btn-primary"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden military-forgot-bg">
      {/* Animated Military Elements */}
      <div className="helicopter military-element" style={{top: '25%', left: '15%'}}></div>
      <div className="tank military-element" style={{bottom: '25%', right: '15%'}}></div>
      
      {/* Explosion Effects */}
      <div className="explosion-effect" style={{
        top: '40%',
        right: '30%',
        animationDelay: '1.5s'
      }}></div>
      
      <div className="max-w-md w-full space-y-8 relative z-10">
        <div className="glass-effect rounded-2xl p-8">
          <div className="text-center mb-8">
            <div className="logo-container">
              <img 
                src="https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/21f81b71-8b0d-4663-aa3e-88cfca98583c.png" 
                alt="Military Asset Management Logo" 
                className="military-logo"
              />
            </div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
              Forgot Password
            </h2>
            <p className="mt-2 text-secondary-600 font-medium">
              Enter your email to request a password reset
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-gradient-to-r from-danger-50 to-danger-100 border border-danger-200 text-danger-700 px-4 py-3 rounded-lg">
                <div className="flex items-center">
                  <AlertCircle className="h-5 w-5 mr-2" />
                  {error}
                </div>
              </div>
            )}

            <div className="group">
              <label htmlFor="email" className="block text-sm font-semibold text-secondary-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="input-field pl-12 group-hover:shadow-lg focus:shadow-glow"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-secondary-400 group-focus-within:text-primary-500 transition-colors" />
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 btn-primary disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
              >
                <span className="relative z-10 flex items-center justify-center">
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Sending Reset Link...
                    </>
                  ) : (
                    <>
                      <Mail className="h-5 w-5 mr-2" />
                      Send Reset Link
                    </>
                  )}
                </span>
              </button>
            </div>

          </form>

          <div className="mt-6 text-center">
            <p className="text-secondary-600">
              Remember your password?{' '}
              <Link
                to="/login"
                className="font-semibold text-primary-600 hover:text-primary-500 transition-colors"
              >
                Back to Login
              </Link>
            </p>
          </div>

          <div className="mt-6 p-4 bg-gradient-to-r from-accent-50 to-accent-100 border border-accent-200 rounded-lg">
            <p className="text-sm text-accent-800">
              <strong>Note:</strong> Password reset requests are sent to the system administrator. 
              You will receive assistance via email or phone within 24 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword
