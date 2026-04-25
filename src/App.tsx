import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import CandidateDashboard from './pages/CandidateDashboard'
import CandidateRecommendations from './pages/CandidateRecommendations'
import CandidateApplications from './pages/CandidateApplications'
import CandidateAIAssistant from './pages/CandidateAIAssistant'
import EmployerDashboard from './pages/EmployerDashboard'
import EmployerVacancies from './pages/EmployerVacancies'
import EmployerNewVacancy from './pages/EmployerNewVacancy'
import EmployerApplications from './pages/EmployerApplications'
import EmployerAIAssistant from './pages/EmployerAIAssistant'
import CandidateProfileView from './pages/CandidateProfileView'
import AppHeader from './components/AppHeader'

export default function App() {
  return (
    <BrowserRouter>
      <AppHeader />
      <main className="container" style={{ maxWidth: '900px', margin: '0 auto', padding: '1rem' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/candidate" element={<CandidateDashboard />} />
          <Route path="/candidate/recommendations" element={<CandidateRecommendations />} />
          <Route path="/candidate/applications" element={<CandidateApplications />} />
          <Route path="/candidate/ai-assistant" element={<CandidateAIAssistant />} />
          <Route path="/employer" element={<EmployerDashboard />} />
          <Route path="/employer/vacancies" element={<EmployerVacancies />} />
          <Route path="/employer/vacancies/new" element={<EmployerNewVacancy />} />
          <Route path="/employer/vacancies/edit/:id" element={<EmployerNewVacancy />} />
          <Route path="/employer/applications" element={<EmployerApplications />} />
          <Route path="/employer/ai-assistant" element={<EmployerAIAssistant />} />
          <Route path="/employer/candidate/:id" element={<CandidateProfileView />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
