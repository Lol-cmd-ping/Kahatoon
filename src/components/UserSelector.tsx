import { User } from '../mockApi'

interface UserSelectorProps {
  users: User[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  label: string;
}

export default function UserSelector({ users, selectedId, onSelect, label }: UserSelectorProps) {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>{label}</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {users.map(u => (
          <label key={u.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
            <input 
              type="radio" 
              name={label} 
              checked={selectedId === u.id} 
              onChange={() => onSelect(u.id)} 
            />
            <span>{u.name}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
