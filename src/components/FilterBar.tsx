import { Filter, MapPin, Briefcase } from 'lucide-react'

export default function FilterBar({ filters, setFilters }: { filters: { district: string; sphere: string }, setFilters: React.Dispatch<React.SetStateAction<{ district: string; sphere: string }>> }) {
  return (
    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '1.5rem', padding: '0.5rem 1rem', background: 'var(--bg)', border: '1px solid var(--secondary)', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
      <Filter size={16} color="var(--primary)" />
      <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginRight: '0.5rem' }}>Фильтр:</span>
      
      <div style={{ display: 'flex', alignItems: 'center', flex: 1, gap: '0.5rem', padding: '0.35rem 0.75rem', background: 'var(--bg-page)', borderRadius: '8px', border: '1px solid var(--secondary)' }}>
        <MapPin size={14} color="var(--text-muted)" />
        <input 
          style={{ border: 'none', outline: 'none', background: 'transparent', fontSize: '0.85rem', width: '100%', color: 'var(--text-main)' }}
          placeholder="Укажите район..." 
          value={filters.district || ''}
          onChange={e => setFilters({...filters, district: e.target.value})}
        />
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', flex: 1, gap: '0.5rem', padding: '0.35rem 0.75rem', background: 'var(--bg-page)', borderRadius: '8px', border: '1px solid var(--secondary)' }}>
        <Briefcase size={14} color="var(--text-muted)" />
        <input 
          style={{ border: 'none', outline: 'none', background: 'transparent', fontSize: '0.85rem', width: '100%', color: 'var(--text-main)' }}
          placeholder="Укажите сферу..." 
          value={filters.sphere || ''}
          onChange={e => setFilters({...filters, sphere: e.target.value})}
        />
      </div>
    </div>
  )
}
