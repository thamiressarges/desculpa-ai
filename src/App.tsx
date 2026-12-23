import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import { MockAuthProvider } from './contexts/MockAuthContext'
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

function PublicLayout() {
  return <Outlet />
}

function App() {
  return (
    <MockAuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="registro" element={<RegistroPage />} />
          </Route>
          <Route
            element={<AuthLayout />}>
            <Route path="gerador" element={<GeradorPage />} />
            <Route path="minhas-desculpas" element={<MinhasDesculpasPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MockAuthProvider>
  )
}

export default App
