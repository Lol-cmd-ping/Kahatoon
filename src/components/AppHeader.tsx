import { Link, useNavigate } from 'react-router-dom'
import { Briefcase, User as UserIcon, LogOut } from 'lucide-react'

export default function AppHeader() {
  const navigate = useNavigate();
  const userId = localStorage.getItem('userId');
  const userName = localStorage.getItem('userName');
  const userRole = localStorage.getItem('userRole');

  const handleLogout = () => {
    localStorage.removeItem('userId')
    localStorage.removeItem('userRole')
    localStorage.removeItem('userName')
    navigate('/')
  }

  return (
    <header style={{ background: 'var(--primary)', borderBottom: '1px solid var(--secondary)', padding: '1rem 3rem', marginBottom: '2rem', color: 'white', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
      <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.25rem', fontWeight: 'bold', color: 'white', textDecoration: 'none' }}>
          <Briefcase color="#bfdbfe" /> Mangystau Jobs
        </Link>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          {userId ? (
            <>
              <Link to={userRole === 'CANDIDATE' ? '/candidate' : '/employer'} style={{ color: '#bfdbfe', textDecoration: 'none', fontWeight: 600 }}>
                Кабинет
              </Link>
              <Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'white', fontWeight: 600, background: 'rgba(255,255,255,0.1)', padding: '0.5rem 1rem', borderRadius: '50px' }}>
                <UserIcon size={18} /> Профиль
              </Link>
              <button onClick={handleLogout} className="btn" style={{ background: 'transparent', color: '#bfdbfe', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem' }}>
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn" style={{ background: 'transparent', color: 'white' }}>Вход</Link>
              <Link to="/register" className="btn" style={{ background: 'white', color: 'var(--primary)' }}>Регистрация</Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
