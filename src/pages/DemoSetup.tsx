import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import UserSelector from '../components/UserSelector'
import { User } from '../mockApi'

export default function DemoSetup() {
  const navigate = useNavigate()
  const [users, setUsers] = useState<User[]>([])
  const [candidateId, setCandidateId] = useState<string | null>(localStorage.getItem('candidateId'))
  const [employerId, setEmployerId] = useState<string | null>(localStorage.getItem('employerId'))

  useEffect(() => {
    fetch('/api/users')
      .then(r => r.json())
      .then(data => setUsers(data))
  }, [])

  const candidates = users.filter(u => u.role === 'CANDIDATE')
  const employers = users.filter(u => u.role === 'EMPLOYER')

  const handleSave = () => {
    if (candidateId) localStorage.setItem('candidateId', candidateId)
    if (employerId) localStorage.setItem('employerId', employerId)
    navigate('/')
  }

  return (
    <div>
      <h1 className="page-title">Настройка Demo</h1>
      <p className="page-subtitle">Выберите, от чьего имени вы будете смотреть демо.</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
        <UserSelector 
          users={candidates} 
          selectedId={candidateId} 
          onSelect={setCandidateId} 
          label="Выберите Соискателя" 
        />
        <UserSelector 
          users={employers} 
          selectedId={employerId} 
          onSelect={setEmployerId} 
          label="Выберите Работодателя" 
        />
      </div>

      <button 
        className="btn btn-primary" 
        style={{ marginTop: '2rem', width: '100%', padding: '1rem', fontSize: '1.1rem' }}
        onClick={handleSave}
        disabled={!candidateId || !employerId}
      >
        Продолжить
      </button>
    </div>
  )
}
