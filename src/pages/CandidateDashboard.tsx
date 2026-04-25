import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import VacancyCard from '../components/VacancyCard'
import { Sparkles, FileText, Search, Star, BrainCircuit } from 'lucide-react'
import { Vacancy } from '../mockApi'

export default function CandidateDashboard() {
  const candidateId = localStorage.getItem('userId') || localStorage.getItem('candidateId')
  const [vacancies, setVacancies] = useState<Vacancy[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (candidateId) {
      fetch(`/api/recommendations?candidateId=${candidateId}`)
        .then(r => r.json())
        .then(data => {
          setVacancies(data)
          setLoading(false)
        })
    }
  }, [candidateId])

  const handleApply = async (id: string) => {
    await fetch('/api/applications', {
      method: 'POST',
      body: JSON.stringify({ vacancyId: id, candidateId, message: 'Отклик через ИИ-фильтр' })
    });
    alert('Вы успешно откликнулись на вакансию!');
  }

  if (!candidateId) {
    return <div className="card">Пожалуйста, войдите в систему <Link to="/login" style={{color: 'var(--primary)'}}>Войти</Link></div>
  }

  return (
    <div>
      <h1 className="page-title">Главная панель соискателя</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
        <Link to="/candidate/ai-assistant" className="card" style={{ textAlign: 'center', color: 'white', background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)', textDecoration: 'none' }}>
          <Star size={32} style={{ margin: '0 auto 1rem auto' }}/>
          <h3 style={{ fontSize: '1.1rem' }}>ИИ-Помощник (Лучшие совпадения)</h3>
          <div style={{ fontSize: '0.85rem', opacity: 0.9, marginTop: '0.5rem' }}>Система сама подобрала вам идеальные вакансии</div>
        </Link>
        <Link to="/candidate/applications" className="card" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '0.5rem', textDecoration: 'none', color: 'var(--text-main)' }}>
          <div style={{ background: '#f3f4f6', color: 'var(--text-main)', width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', margin: '0 auto' }}><FileText /></div>
          <h3 style={{ fontWeight: 600, fontSize: '1.1rem' }}>Мои отклики</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Проверьте статус ваших заявок</p>
        </Link>
      </div>

      <div style={{ background: '#eff6ff', padding: '1rem', borderRadius: '12px', marginBottom: '1.5rem', border: '1px solid #dbeafe', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <BrainCircuit size={20} color="var(--primary)" />
        <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--primary)' }}>ИИ-фильтр активен: Вакансии отсортированы по вашим навыкам и району</span>
      </div>

      <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Рекомендации для вас</h2>
      
      {loading ? (
        <div className="text-muted">Загружаем персональные предложения...</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {vacancies.map(v => (
            <VacancyCard key={v.id} vacancy={v} onApply={handleApply} />
          ))}
          {vacancies.length === 0 && <div className="text-muted">Пока нет подходящих вакансий.</div>}
        </div>
      )}
    </div>
  )
}
