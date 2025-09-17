import { useState } from "react"

import { useQuery } from "@tanstack/react-query"
import {
  AlertCircle,
  Building,
  CheckCircle,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  Mail,
  User,
  UserPlus,
} from "lucide-react"
import { Link, useNavigate } from "react-router-dom"

import useLogin from "@/features/auth/api/use-login"
import useRegister from "@/features/auth/api/use-register"
import { getCompanies } from "@/features/dashboard/api/company-api.ts"

export default function RegisterPage() {
  const register = useRegister()
  const login = useLogin()
  const navigate = useNavigate()

  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [passwordConfirmation, setPasswordConfirmation] = useState("")
  const [companyId, setCompanyId] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState("")

  const { data: companiesResponse, isLoading: companiesLoading } = useQuery({
    queryKey: ["companies"],
    queryFn: getCompanies,
  })

  const companies = companiesResponse?.data || []

  // Password validation
  const passwordsMatch =
    password === passwordConfirmation && password.length > 0
  const passwordStrong = password.length >= 8

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!passwordsMatch) {
      setError("Passwords do not match")
      return
    }

    if (!passwordStrong) {
      setError("Password must be at least 8 characters long")
      return
    }

    register.mutate(
      {
        username,
        email,
        password,
        password_confirmation: passwordConfirmation,
        company_id: companyId ? Number(companyId) : null,
      },
      {
        onSuccess: () => {
          // Auto login after registration
          login.mutate(
            { email, password },
            {
              onSuccess: () => {
                navigate("/my-documents")
              },
              onError: () => {
                navigate("/auth/login")
              },
            }
          )
        },
        onError: (error: any) => {
          setError(
            error?.response?.data?.message ||
              "Registration failed. Please try again."
          )
        },
      }
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-app-primary-main via-app-primary-light to-app-primary-main px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <div className="text-center">
          <img
            src="/images/app-logo.png"
            alt="App Logo"
            className="mx-auto h-12 w-auto"
          />
          <h2 className="mt-6 text-3xl font-extrabold text-white">
            Create your account
          </h2>
          <p className="mt-2 text-sm text-gray-200">
            Join us and start managing your documents
          </p>
        </div>

        {/* Form */}
        <div className="rounded-2xl bg-white p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4">
                <AlertCircle className="h-5 w-5 flex-shrink-0 text-red-500" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {/* Username Field */}
            <div>
              <label
                htmlFor="username"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Username
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="relative block w-full appearance-none rounded-lg border border-gray-300 py-3 pl-10 pr-3 text-gray-900 placeholder-gray-500 transition-colors focus:z-10 focus:border-app-primary-main focus:outline-none focus:ring-2 focus:ring-app-primary-main"
                  placeholder="Choose a username"
                />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Email address
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="relative block w-full appearance-none rounded-lg border border-gray-300 py-3 pl-10 pr-3 text-gray-900 placeholder-gray-500 transition-colors focus:z-10 focus:border-app-primary-main focus:outline-none focus:ring-2 focus:ring-app-primary-main"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            {/* Company Field */}
            <div>
              <label
                htmlFor="company"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Company
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Building className="h-5 w-5 text-gray-400" />
                </div>
                <select
                  id="company"
                  value={companyId}
                  onChange={(e) => setCompanyId(e.target.value)}
                  disabled={companiesLoading}
                  required
                  className="relative block w-full appearance-none rounded-lg border border-gray-300 py-3 pl-10 pr-3 text-gray-900 transition-colors focus:z-10 focus:border-app-primary-main focus:outline-none focus:ring-2 focus:ring-app-primary-main disabled:bg-gray-50"
                >
                  <option value="" disabled>
                    Select a company
                  </option>
                  {companies.map((company) => (
                    <option key={company.companyId} value={company.companyId}>
                      {company.companyName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Password
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="relative block w-full appearance-none rounded-lg border border-gray-300 py-3 pl-10 pr-10 text-gray-900 placeholder-gray-500 transition-colors focus:z-10 focus:border-app-primary-main focus:outline-none focus:ring-2 focus:ring-app-primary-main"
                  placeholder="Choose a strong password"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 flex items-center pr-3"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  )}
                </button>
              </div>
              {password && (
                <div className="mt-2">
                  <div
                    className={`flex items-center gap-1 text-xs ${passwordStrong ? "text-green-600" : "text-red-600"}`}
                  >
                    {passwordStrong ? (
                      <CheckCircle size={14} />
                    ) : (
                      <AlertCircle size={14} />
                    )}
                    {passwordStrong
                      ? "Strong password"
                      : "Password must be at least 8 characters"}
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Confirm Password
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                  required
                  className="relative block w-full appearance-none rounded-lg border border-gray-300 py-3 pl-10 pr-10 text-gray-900 placeholder-gray-500 transition-colors focus:z-10 focus:border-app-primary-main focus:outline-none focus:ring-2 focus:ring-app-primary-main"
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 flex items-center pr-3"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  )}
                </button>
              </div>
              {passwordConfirmation && (
                <div className="mt-2">
                  <div
                    className={`flex items-center gap-1 text-xs ${passwordsMatch ? "text-green-600" : "text-red-600"}`}
                  >
                    {passwordsMatch ? (
                      <CheckCircle size={14} />
                    ) : (
                      <AlertCircle size={14} />
                    )}
                    {passwordsMatch
                      ? "Passwords match"
                      : "Passwords do not match"}
                  </div>
                </div>
              )}
            </div>

            {/* Register Button */}
            <button
              type="submit"
              disabled={
                register.isPending ||
                login.isPending ||
                !passwordsMatch ||
                !passwordStrong
              }
              className="group relative flex w-full justify-center rounded-lg border border-transparent bg-app-primary-main px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-app-primary-light focus:outline-none focus:ring-2 focus:ring-app-primary-main focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <UserPlus className="h-5 w-5 text-white" />
              </span>
              {register.isPending || login.isPending
                ? "Creating account..."
                : "Create account"}
            </button>

            {/* Login Link */}
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{" "}
                <Link
                  to="/auth/login"
                  className="inline-flex items-center gap-1 font-medium text-app-primary-main transition-colors hover:text-app-primary-light"
                >
                  <LogIn size={16} />
                  Sign in
                </Link>
              </p>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-xs text-gray-300">
            By creating an account, you agree to our Terms of Service and
            Privacy Policy
          </p>
        </div>
      </div>
    </div>
  )
}
