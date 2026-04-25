import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import MatchBadge from '../components/MatchBadge'
import { ArrowLeft } from 'lucide-react'
import { Application } from '../mockApi'

export default function CandidateApplications() {
  const candidateId = localStorage.getItem('userId') || localStorage.getItem('candidateId')
  const [apps, setApps] = useState<Application[]>([])

  useEffect(() => {
    if (candidateId) {
      fetch(`/api/applications?candidateId=${candidateId}`)
        .then(r => r.json())
        .then(data => setApps(data))
    }
  }, [candidateId])

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'PENDING': return <span style={{ padding: '0.25rem 0.5rem', background: '#f3f4f6', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 600 }}>Ожидает</span>;
      case 'CONTACTED': return <span style={{ padding: '0.25rem 0.5rem', background: 'var(--primary)', color: 'white', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 600 }}>Связь установлена</span>;
      case 'ACCEPTED': return <span style={{ padding: '0.25rem 0.5rem', background: 'var(--success)', color: 'white', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 600 }}>Принят</span>;
      case 'REJECTED': return <span style={{ padding: '0.25rem 0.5rem', background: 'var(--danger)', color: 'white', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 600 }}>Отказ</span>;
      default: return null;
    }
  }

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/candidate" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', textDecoration: 'none' }}><ArrowLeft size={16}/> В кабинет</Link>
      </div>
      <h1 className="page-title">Мои отклики</h1>
      <p className="page-subtitle">Отслеживайте статусы ваших заявок.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem' }}>
        {apps.map(app => (
          <div key={app.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{app.vacancyTitle}</h3>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Дата отклика: {new Date(app.createdAt).toLocaleDateString()}</div>
              </div>
              {getStatusBadge(app.status)}
            </div>
            {app.matchScore && <MatchBadge score={app.matchScore} />}
          </div>
        ))}
        {apps.length === 0 && <div className="text-muted">Вы еще никуда не откликались.</div>}
      </div>
    </div>
  )
}
