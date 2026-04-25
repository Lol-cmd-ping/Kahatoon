import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import VacancyManageCard from '../components/VacancyManageCard'
import { ArrowLeft, Plus, Sparkles } from 'lucide-react'
import { Vacancy } from '../mockApi'

export default function EmployerVacancies() {
  const navigate = useNavigate()
  const employerId = localStorage.getItem('userId') || localStorage.getItem('employerId')
  const [vacancies, setVacancies] = useState<Vacancy[]>([])

  useEffect(() => {
    if (!employerId) {
      navigate('/login')
      return
    }
    fetch(`/api/vacancies?employerId=${employerId}`)
      .then(res => res.json())
      .then(data => setVacancies(data))
  }, [employerId, navigate])

  const handleDelete = async (id: string) => {
    await fetch(`/api/vacancies/${id}`, { method: 'DELETE' })
    setVacancies(prev => prev.filter(v => v.id !== id))
  }

  return (
    <div>
      <div className="mb-4">
        <Link to="/employer" className="flex items-center gap-2 text-muted mb-2"><ArrowLeft size={16}/> В кабинет</Link>
        <div className="flex justify-between items-end">
          <div>
            <h1 className="page-title">Мои вакансии</h1>
            <p className="page-subtitle mb-0">Управление вашими позициями</p>
          </div>
          <Link to="/employer/vacancies/new" className="btn btn-primary"><Plus size={18}/> Создать новую</Link>
        </div>
      </div>

      <Link to="/employer/ai-assistant" className="card mb-4" style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: '#eff6ff', border: '1px solid #dbeafe', textDecoration: 'none', color: 'var(--primary)' }}>
        <Sparkles color="var(--primary)" />
        <div>
          <h3 style={{ fontWeight: 700 }}>ИИ-Помощник по подбору</h3>
          <p style={{ fontSize: '0.9rem', marginBottom: 0 }}>Нажмите, чтобы ИИ нашел лучших кандидатов для этих вакансий</p>
        </div>
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
        {vacancies.map(v => (
          <VacancyManageCard key={v.id} vacancy={v} onDelete={handleDelete} />
        ))}
        {vacancies.length === 0 && (
          <div className="text-muted text-center p-8 card">У вас пока нет активных вакансий.</div>
        )}
      </div>
    </div>
  )
}
