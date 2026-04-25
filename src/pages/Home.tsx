import { Link } from 'react-router-dom'
import { Briefcase, User, ArrowRight } from 'lucide-react'

export default function Home() {
  const userId = localStorage.getItem('userId');
  const userRole = localStorage.getItem('userRole');

  return (
    <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
      <h1 className="page-title" style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--primary)' }}>Mangystau Jobs</h1>
      <p className="page-subtitle" style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
        Платформа занятости для молодежи и малого бизнеса Мангистау
      </p>

      {userId ? (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Link to={userRole === 'CANDIDATE' ? '/candidate' : '/employer'} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem', padding: '1rem 2rem' }}>
            В личный кабинет <ArrowRight size={20} />
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/register?role=CANDIDATE" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem', padding: '1rem 2rem' }}>
            <User size={20} /> Найти работу
          </Link>
          <Link to="/register?role=EMPLOYER" className="btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem', padding: '1rem 2rem', border: '1px solid var(--primary)', color: 'var(--primary)', background: 'transparent' }}>
            <Briefcase size={20} /> Найти сотрудников
          </Link>
        </div>
      )}
    </div>
  )
}
