import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Sparkles, Briefcase } from 'lucide-react'
import { Vacancy } from '../mockApi'

export default function CandidateAIAssistant() {
  const navigate = useNavigate()
  const candidateId = localStorage.getItem('userId')
  const [vacancies, setVacancies] = useState<Vacancy[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!candidateId) {
      navigate('/login')
      return
    }
    fetch(`/api/recommendations?candidateId=${candidateId}`)
      .then(r => r.json())
      .then(data => {
        setVacancies(data)
        setLoading(false)
      })
  }, [candidateId, navigate])

  if (loading) return <div className="text-center mt-8">Анализируем рынок вакансий...</div>

  const topMatches = vacancies.filter(v => (v.matchScore || 0) > 40).slice(0, 3)

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="mb-4">
        <Link to="/candidate" className="flex items-center gap-2 text-muted mb-2"><ArrowLeft size={16}/> В кабинет</Link>
        <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#1e40af' }}>
          <Sparkles /> ИИ-Помощник (Лучшие из лучших)
        </h1>
        <p className="text-muted">Я проанализировал ваш опыт и навыки. Вот ТОП-3 идеальных вакансий, куда вас с большой вероятностью возьмут прямо сейчас!</p>
      </div>

      {topMatches.length === 0 ? (
        <div className="card text-center text-muted">Пока нет идеальных совпадений. Попробуйте обновить навыки в профиле.</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {topMatches.map((v, idx) => (
            <div key={v.id} className="card" style={{ borderLeft: '4px solid #1e40af', position: 'relative', overflow: 'hidden' }}>
              {idx === 0 && <div style={{ position: 'absolute', top: 0, right: 0, background: '#f59e0b', color: 'white', padding: '0.25rem 1rem', borderBottomLeftRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' }}>САМЫЙ ТОП</div>}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#0f172a' }}>{v.title}</h2>
                  <div className="text-sm text-muted mb-2">{v.sphere} | {v.city}, {v.district}</div>
                  <div style={{ fontWeight: 'bold', color: '#10b981', marginBottom: '1rem' }}>{v.salary}</div>
                  
                  <div style={{ background: 'var(--bg-page)', padding: '0.75rem', borderRadius: '8px', fontSize: '0.9rem' }}>
                    <div style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                      Совпадение: <span className="badge" style={{ background: '#dcfce7', color: '#166534' }}>{v.matchScore}%</span>
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.2rem', color: '#475569' }}>
                      {v.matchReasons?.map((r, i) => <li key={i}>{r}</li>)}
                    </ul>
                  </div>
                </div>
                <button className="btn btn-primary" onClick={() => navigate('/candidate/recommendations')} style={{ marginTop: '1rem' }}>
                  <Briefcase size={16} /> Посмотреть детали
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
