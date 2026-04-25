
import MatchBadge from './MatchBadge'
import { MapPin, Briefcase, Coins } from 'lucide-react'
import { Vacancy } from '../mockApi'

export interface VacancyProps {
  vacancy: Vacancy;
  onApply?: (id: string) => void;
  hideApply?: boolean;
}

export default function VacancyCard({ vacancy, onApply, hideApply }: VacancyProps) {
  return (
    <div className="card flex-col gap-4">
      <div className="flex justify-between items-start">
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>{vacancy.title}</h3>
          <div className="text-muted text-sm">{vacancy.sphere}</div>
        </div>
        {vacancy.matchScore !== undefined && <MatchBadge score={vacancy.matchScore} />}
      </div>
      
      <p style={{ fontSize: '0.95rem' }}>{vacancy.description}</p>
      
      <div className="flex gap-4 text-sm text-muted mt-2">
        <span className="flex items-center gap-2"><MapPin size={16}/> {vacancy.district}</span>
        <span className="flex items-center gap-2"><Briefcase size={16}/> {vacancy.employmentType}</span>
        <span className="flex items-center gap-2 font-semibold" style={{ color: 'var(--text-main)' }}><Coins size={16}/> {vacancy.salary}</span>
      </div>

      <div className="mt-2">
        <strong className="text-sm">Навыки: </strong>
        <span className="text-sm text-muted">{vacancy.requiredSkills?.join(', ')}</span>
      </div>

      {vacancy.matchReasons && vacancy.matchReasons.length > 0 && (
        <div style={{ background: 'var(--bg-page)', padding: '0.75rem', borderRadius: '8px', fontSize: '0.85rem' }} className="mt-2 text-muted">
          <strong style={{ color: 'var(--primary)' }}>Почему вы подходите:</strong>
          <ul style={{ paddingLeft: '1.25rem', marginTop: '0.25rem' }}>
            {vacancy.matchReasons.map((r: string, i: number) => <li key={i}>{r}</li>)}
          </ul>
        </div>
      )}
      
      {!hideApply && (
        <button className="btn btn-primary mt-4" onClick={() => onApply?.(vacancy.id)}>
          Откликнуться
        </button>
      )}
    </div>
  )
}
