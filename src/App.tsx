import { BrowserRouter, Routes, Route, Outlet, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { Navbar } from './components/Navbar'
import Home from './pages/Home'
import { LoginPage } from './pages/Login'
import { RegistroPage } from './pages/Registro'
import { GeradorPage } from './pages/Gerador'
import { MinhasDesculpasPage } from './pages/MinhasDesculpas'

function AuthLayout() {
  return (
    <>
      <Navbar />
      <main className="pt-20 md:pt-24 px-4">
        <Outlet />
      </main>
    </>
  )
}

function RequireAuth() {
  const { isAuthenticated, isLoading } = useAuth()
  if (isLoading) return null
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <Outlet />
}

function RequireGuest() {
  const { isAuthenticated, isLoading } = useAuth()
  if (isLoading) return null
  if (isAuthenticated) return <Navigate to="/gerador" replace />
  return <Outlet />
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route element={<RequireGuest />}>
            <Route path="login" element={<LoginPage />} />
            <Route path="registro" element={<RegistroPage />} />
          </Route>
          <Route element={<AuthLayout />}>
            <Route element={<RequireAuth />}>
              <Route path="gerador" element={<GeradorPage />} />
              <Route path="minhas-desculpas" element={<MinhasDesculpasPage />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
