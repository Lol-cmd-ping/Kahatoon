import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PlusCircle, List, Users, Sparkles, BrainCircuit } from 'lucide-react'
import CandidateCard from '../components/CandidateCard'
import { User } from '../mockApi'

export default function EmployerDashboard() {
  const employerId = localStorage.getItem('userId') || localStorage.getItem('employerId')
  const [candidates, setCandidates] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/users')
      .then(r => r.json())
      .then(data => {
        // Показываем только соискателей
        setCandidates(data.filter((u: User) => u.role === 'CANDIDATE'))
        setLoading(false)
      })
  }, [])

  if (!employerId) {
    return <div className="card">Пожалуйста, войдите в систему <Link to="/login" style={{color: 'var(--primary)'}}>Войти</Link></div>
  }

  return (
    <div>
      <h1 className="page-title">Кабинет работодателя</h1>
      <p className="page-subtitle">Управляйте вакансиями и откликами кандидатов.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '2rem', marginBottom: '3rem' }}>
        <Link to="/employer/vacancies/new" className="card hover:shadow-md transition" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'var(--text-main)', textAlign: 'center' }}>
          <div style={{ background: '#e0e7ff', color: 'var(--primary)', padding: '1rem', borderRadius: '50%' }}><PlusCircle size={32}/></div>
          <div>
            <h3 style={{ fontWeight: 600, fontSize: '1.1rem' }}>Создать вакансию</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Опубликуйте новую позицию</p>
          </div>
        </Link>
        
        <Link to="/employer/vacancies" className="card hover:shadow-md transition" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'var(--text-main)', textAlign: 'center' }}>
          <div style={{ background: '#f3f4f6', color: 'var(--text-main)', padding: '1rem', borderRadius: '50%' }}><List size={32}/></div>
          <div>
            <h3 style={{ fontWeight: 600, fontSize: '1.1rem' }}>Мои вакансии</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Управление опубликованными</p>
          </div>
        </Link>

        <Link to="/employer/applications" className="card hover:shadow-md transition" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'var(--text-main)', textAlign: 'center' }}>
          <div style={{ background: '#dcfce7', color: 'var(--success)', padding: '1rem', borderRadius: '50%' }}><Users size={32}/></div>
          <div>
            <h3 style={{ fontWeight: 600, fontSize: '1.1rem' }}>Отклики</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Просмотр кандидатов</p>
          </div>
        </Link>
        <Link to="/employer/ai-assistant" className="card" style={{ textAlign: 'center', color: 'white', background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)', gridColumn: 'span 3' }}>
          <Sparkles size={32} style={{ margin: '0 auto 1rem auto' }}/>
          <h3 style={{ fontSize: '1.1rem' }}>ИИ-Помощник (Лучшие из лучших)</h3>
          <div style={{ fontSize: '0.9rem', opacity: 0.9, marginTop: '0.5rem' }}>Поиск идеальных кандидатов на рынке</div>
        </Link>
      </div>

      <div style={{ background: '#eff6ff', padding: '1.25rem', borderRadius: '12px', marginBottom: '1.5rem', border: '1px solid #dbeafe', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <BrainCircuit size={24} color="var(--primary)" />
        <div>
          <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--primary)', display: 'block' }}>База соискателей</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Ниже представлены все зарегистрированные кандидаты на платформе</span>
        </div>
      </div>

      <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Все кандидаты</h2>
      
      {loading ? (
        <div className="text-muted">Загружаем список соискателей...</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {candidates.map(c => (
            <CandidateCard key={c.id} candidate={c} />
          ))}
          {candidates.length === 0 && <div className="text-muted">Соискателей пока нет.</div>}
        </div>
      )}
    </div>
  )
}
