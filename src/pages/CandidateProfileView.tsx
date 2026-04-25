import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Phone, MapPin, Send, Briefcase, User as UserIcon, Calendar, CheckCircle } from 'lucide-react'
import { User } from '../mockApi'

export default function CandidateProfileView() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [candidate, setCandidate] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) {
      fetch(`/api/users/${id}`)
        .then(res => {
          if (!res.ok) throw new Error('Not found')
          return res.json()
        })
        .then(data => {
          setCandidate(data)
          setLoading(false)
        })
        .catch(() => {
          navigate('/employer')
        })
    }
  }, [id, navigate])

  if (loading) return <div className="text-center p-12">Загрузка профиля...</div>
  if (!candidate) return <div className="text-center p-12">Кандидат не найден</div>

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="mb-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-muted mb-4 btn" style={{ background: 'transparent', padding: 0 }}>
          <ArrowLeft size={18}/> Назад
        </button>
        
        <div className="card" style={{ display: 'flex', gap: '2rem', alignItems: 'center', padding: '2rem', flexWrap: 'wrap' }}>
          <div style={{ width: '120px', height: '120px', background: 'var(--primary)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <UserIcon size={64} />
          </div>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', color: '#0f172a' }}>{candidate.name}</h1>
            <div className="flex gap-4 items-center flex-wrap">
              <span className="badge badge-primary" style={{ padding: '0.5rem 1rem' }}>{candidate.role === 'CANDIDATE' ? 'Соискатель' : 'Работодатель'}</span>
              <span style={{ color: 'var(--success)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <CheckCircle size={16} /> Профиль подтвержден
              </span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Phone size={18} color="var(--primary)" /> Контакты
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>Телефон</label>
              <a href={`tel:${candidate.phone}`} style={{ fontWeight: 600, color: 'inherit', textDecoration: 'none' }}>{candidate.phone || 'Не указан'}</a>
            </div>
            {candidate.telegramId && (
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>Telegram</label>
                <a href={`https://t.me/${candidate.telegramId.replace('@', '')}`} target="_blank" rel="noreferrer" style={{ fontWeight: 600, color: '#0088cc', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Send size={14} /> {candidate.telegramId}
                </a>
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MapPin size={18} color="var(--primary)" /> Местоположение
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>Город</label>
              <div style={{ fontWeight: 600 }}>{candidate.city || 'Не указан'}</div>
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>Район / Микрорайон</label>
              <div style={{ fontWeight: 600 }}>{candidate.district || 'Не указан'}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="card mb-6">
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Briefcase size={18} color="var(--primary)" /> Опыт и Навыки
        </h3>
        
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>Уровень опыта</label>
          <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', fontWeight: 600, border: '1px solid #e2e8f0' }}>
             {candidate.experienceLevel || 'Без опыта'}
          </div>
        </div>

        <div>
          <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.75rem' }}>Ключевые навыки</label>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {candidate.skills && candidate.skills.length > 0 ? (
              candidate.skills.map(skill => (
                <span key={skill} className="badge badge-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}>{skill}</span>
              ))
            ) : (
              <span className="text-muted">Навыки не указаны</span>
            )}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <button className="btn btn-primary" style={{ flex: 1, padding: '1rem' }} onClick={() => alert('Приглашение отправлено!')}>
          Пригласить на работу
        </button>
        <a href={`https://t.me/${candidate.telegramId?.replace('@', '')}`} target="_blank" rel="noreferrer" className="btn" style={{ flex: 1, padding: '1rem', background: '#0088cc', color: 'white', textDecoration: 'none', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <Send size={20} /> Написать в Telegram
        </a>
      </div>
    </div>
  )
}
