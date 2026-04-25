import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import ApplicationStatusControl from '../components/ApplicationStatusControl'
import MatchBadge from '../components/MatchBadge'
import { ArrowLeft, Phone, MapPin, Sparkles, Send } from 'lucide-react'

import { Application } from '../mockApi'

export default function EmployerApplications() {
  const navigate = useNavigate()
  const employerId = localStorage.getItem('userId') || localStorage.getItem('employerId')
  const [apps, setApps] = useState<Application[]>([])


  useEffect(() => {
    if (!employerId) {
      navigate('/login')
      return
    }
    fetch(`/api/applications?employerId=${employerId}`)
      .then(res => res.json())
      .then(data => setApps(data))
  }, [employerId, navigate])

  const handleStatusChange = async (id: string, status: string) => {
    await fetch(`/api/applications/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    })
    setApps(prevApps => prevApps.map(a => a.id === id ? { ...a, status: status as Application['status'] } : a))
  }


  return (
    <div>
      <div className="mb-4">
        <Link to="/employer" className="flex items-center gap-2 text-muted mb-2"><ArrowLeft size={16}/> В кабинет</Link>
        <h1 className="page-title">Отклики кандидатов</h1>
        <p className="page-subtitle">Управляйте откликами и связывайтесь с кандидатами</p>
      </div>

      {apps.length > 0 && (
        <div className="card" style={{ background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)', border: '1px solid #bbf7d0', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#166534', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={20} /> AI Анализ: Кого лучше взять?
          </h2>
          {(() => {
            const sorted = [...apps].sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
            const topCandidate = sorted[0];
            const otherCandidates = sorted.slice(1);

            return (
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.95rem' }}>
                <li>
                  <strong style={{ color: '#14532d' }}>🏆 Идеальный кандидат:</strong> <b>{topCandidate.candidateName}</b> (Совпадение: {topCandidate.matchScore}%). 
                  Этот кандидат обладает нужными навыками ({topCandidate.candidateSkills?.join(', ') || 'базовые'}) и находится ближе всего к месту работы.
                </li>
                {otherCandidates.length > 0 && (
                  <li>
                    <strong style={{ color: '#14532d' }}>💡 Альтернатива:</strong> <b>{otherCandidates[0].candidateName}</b> также является хорошим вариантом, но имеет чуть меньший процент совпадения.
                  </li>
                )}
                <li style={{ marginTop: '0.5rem', paddingTop: '0.75rem', borderTop: '1px solid #bbf7d0' }}>
                  <strong style={{ color: '#14532d' }}>Окончательный вердикт ИИ:</strong> С точки зрения максимальной выгоды (меньше затрат на обучение и адаптацию) рекомендуем в первую очередь нанять <b>{topCandidate.candidateName}</b> на позицию "{topCandidate.vacancyTitle}".
                </li>
              </ul>
            )
          })()}
        </div>
      )}

      <div className="flex flex-col gap-4 mt-4">
        {apps.length === 0 && <div className="text-muted">У вас пока нет откликов.</div>}
        {apps.map(app => (
          <div key={app.id} className="card flex justify-between items-center flex-wrap" style={{ gap: '2rem' }}>
            <div className="flex flex-col gap-2" style={{ flex: 1, minWidth: '300px' }}>
              <div className="flex items-center gap-4 mb-2">
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>{app.candidateName}</h3>
                <MatchBadge score={app.matchScore} />
              </div>
              
              <div className="text-sm font-semibold mb-2" style={{ color: 'var(--primary)' }}>
                Вакансия: {app.vacancyTitle}
              </div>

              <div className="flex gap-4 text-sm text-muted">
                {app.candidatePhone && <span className="flex items-center gap-2"><Phone size={14}/> {app.candidatePhone}</span>}
                {app.candidateTelegram && <span className="flex items-center gap-2" style={{ color: '#0088cc' }}><Send size={14}/> {app.candidateTelegram}</span>}
                {app.candidateDistrict && <span className="flex items-center gap-2"><MapPin size={14}/> {app.candidateDistrict}</span>}
              </div>
              
              {app.candidateSkills && app.candidateSkills.length > 0 && (
                <div className="mt-2 text-sm">
                  <strong>Навыки кандидата:</strong> <span className="text-muted">{app.candidateSkills?.join(', ')}</span>
                </div>
              )}
            </div>
            
            <div className="flex flex-col items-end gap-2" style={{ minWidth: '200px' }}>
              <div className="text-sm text-muted mb-2">
                Откликнулся: {new Date(app.createdAt).toLocaleDateString()}
              </div>
              <ApplicationStatusControl 
                status={app.status} 
                onChange={(s) => handleStatusChange(app.id, s)} 
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
