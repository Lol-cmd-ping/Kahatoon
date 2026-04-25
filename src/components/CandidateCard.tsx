import { User, Send, Phone, MapPin, Briefcase, Eye } from 'lucide-react'
import { Link } from 'react-router-dom'
import { User as UserType } from '../mockApi'

export default function CandidateCard({ candidate }: { candidate: UserType }) {
  return (
    <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
      <div style={{ flex: 1, minWidth: '250px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
          <div style={{ width: '40px', height: '40px', background: '#eff6ff', color: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <User size={20} />
          </div>
          <Link to={`/employer/candidate/${candidate.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700, cursor: 'pointer' }} className="hover:text-primary transition">
              {candidate.name}
            </h3>
          </Link>
        </div>
        
        <div className="flex gap-4 text-sm text-muted mb-3" style={{ flexWrap: 'wrap' }}>
          {candidate.phone && <span className="flex items-center gap-1"><Phone size={14}/> {candidate.phone}</span>}
          {candidate.telegramId && <span className="flex items-center gap-1" style={{ color: '#0088cc' }}><Send size={14}/> {candidate.telegramId}</span>}
          {candidate.city && <span className="flex items-center gap-1"><MapPin size={14}/> {candidate.city}, {candidate.district}</span>}
        </div>

        <div className="flex items-center gap-2 text-sm">
          <Briefcase size={14} color="var(--primary)" />
          <strong>Опыт:</strong> <span className="text-muted">{candidate.experienceLevel || 'Не указан'}</span>
        </div>

        {candidate.skills && candidate.skills.length > 0 && (
          <div className="mt-2" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {candidate.skills.map(s => (
              <span key={s} className="badge badge-primary" style={{ fontSize: '0.75rem' }}>{s}</span>
            ))}
          </div>
        )}
      </div>
      
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <Link to={`/employer/candidate/${candidate.id}`} className="btn" style={{ padding: '0.6rem 1rem', fontSize: '0.9rem', background: '#f3f4f6', color: 'var(--text-main)' }}>
          <Eye size={16} /> Посмотреть
        </Link>
        <button className="btn btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem' }} onClick={() => alert('Приглашение отправлено!')}>
          Пригласить
        </button>
      </div>
    </div>
  )
}
