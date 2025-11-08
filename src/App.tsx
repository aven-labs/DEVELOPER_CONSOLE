import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useAuthStore } from '@/store/auth.store'
import { PrivateRoute } from '@/components/PrivateRoute'
import { Login } from '@/views/Login'
import { Signup } from '@/views/Signup'
import { Dashboard } from '@/views/Dashboard'
import { VerifyEmail } from '@/views/VerifyEmail'
import { AddAgent } from '@/views/AddAgent'
import { AgentDetail } from '@/views/AgentDetail'
import { EditAgent } from '@/views/EditAgent'

function App() {
  const { initialize, initialized } = useAuthStore()

  useEffect(() => {
    if (!initialized) {
      initialize()
    }
  }, [initialize, initialized])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/add-agent"
          element={
            <PrivateRoute>
              <AddAgent />
            </PrivateRoute>
          }
        />
        <Route
          path="/agents/:id"
          element={
            <PrivateRoute>
              <AgentDetail />
            </PrivateRoute>
          }
        />
        <Route
          path="/agents/:id/edit"
          element={
            <PrivateRoute>
              <EditAgent />
            </PrivateRoute>
          }
        />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
