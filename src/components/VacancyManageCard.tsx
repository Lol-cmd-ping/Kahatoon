import { MapPin, Briefcase, Trash2, Edit2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Vacancy } from '../mockApi'

export default function VacancyManageCard({ vacancy, onDelete }: { vacancy: Vacancy, onDelete: (id: string) => void }) {
  return (
    <div className="card flex-col gap-4" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{vacancy.title}</h3>
        <div className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>{vacancy.sphere}</div>
        <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><MapPin size={14}/> {vacancy.city}, {vacancy.district}, {vacancy.address}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Briefcase size={14}/> Опыт: {vacancy.experienceLevel}</span>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <Link to={`/employer/vacancies/edit/${vacancy.id}`} style={{ color: 'var(--primary)', padding: '0.5rem', display: 'flex', alignItems: 'center' }}>
          <Edit2 size={20} />
        </Link>
        <button onClick={() => onDelete(vacancy.id)} style={{ color: 'var(--danger)', background: 'transparent', border: 'none', cursor: 'pointer', padding: '0.5rem' }}>
          <Trash2 size={20} />
        </button>
      </div>
    </div>
  )
}
