import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Sparkles, UserCheck, Send } from 'lucide-react'
import { Vacancy, User } from '../mockApi'

interface AIMatch {
  vacancy: Vacancy;
  topCandidates: {
    candidate: User;
    score: number;
    reasons: string[];
  }[];
}

export default function EmployerAIAssistant() {
  const navigate = useNavigate()
  const employerId = localStorage.getItem('userId')
  const [matches, setMatches] = useState<AIMatch[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!employerId) {
      navigate('/login')
      return
    }
    fetch(`/api/ai/employer-matches?employerId=${employerId}`)
      .then(r => r.json())
      .then(data => {
        setMatches(data)
        setLoading(false)
      })
  }, [employerId, navigate])

  if (loading) return <div className="text-center mt-8">Анализируем базу кандидатов...</div>

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="mb-4">
        <Link to="/employer" className="flex items-center gap-2 text-muted mb-2"><ArrowLeft size={16}/> В кабинет</Link>
        <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#1e40af' }}>
          <Sparkles /> ИИ-Помощник (Лучшие из лучших)
        </h1>
        <p className="text-muted">Я проанализировал ваши открытые вакансии и подобрал идеальных кандидатов на рынке, которые вам точно подойдут!</p>
      </div>

      {matches.length === 0 ? (
        <div className="card text-center text-muted">У вас пока нет открытых вакансий для анализа.</div>
      ) : (
        matches.map(match => (
          <div key={match.vacancy.id} className="card mb-4" style={{ borderLeft: '4px solid #1e40af' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Кандидаты для: <strong>{match.vacancy.title}</strong></h2>
            
            {match.topCandidates.length === 0 ? (
              <p className="text-muted">Пока нет подходящих кандидатов с нужными навыками.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {match.topCandidates.map((c, idx) => (
                  <div key={c.candidate.id} style={{ background: 'var(--bg-page)', padding: '1rem', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{idx + 1}. {c.candidate.name}</span>
                        <span className="badge" style={{ background: '#dcfce7', color: '#166534' }}>{c.score}% Совпадение</span>
                      </div>
                      <div className="text-sm text-muted mb-2">Опыт: {c.candidate.experienceLevel || 'Не указан'} | {c.candidate.city}, {c.candidate.district}</div>
                      <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.85rem', color: '#1e40af' }}>
                        {c.reasons.map((r, i) => <li key={i}>{r}</li>)}
                      </ul>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-end' }}>
                      <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }} onClick={() => alert('Приглашение отправлено кандидату!')}>
                        <UserCheck size={16} /> Пригласить
                      </button>
                      {c.candidate.telegramId && (
                        <span style={{ fontSize: '0.85rem', color: '#0088cc', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Send size={14} /> {c.candidate.telegramId}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  )
}
