import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ phone, password })
    })

    if (res.ok) {
      const user = await res.json()
      localStorage.setItem('userId', user.id)
      localStorage.setItem('userRole', user.role)
      localStorage.setItem('userName', user.name)
      
      if (user.role === 'CANDIDATE') navigate('/candidate')
      else navigate('/employer')
    } else {
      const data = await res.json()
      setError(data.error || 'Ошибка входа')
    }
  }

  return (
    <div style={{ maxWidth: '400px', margin: '4rem auto' }}>
      <h1 className="page-title text-center">Вход в систему</h1>
      <form className="card flex-col gap-4" onSubmit={handleLogin}>
        {error && <div style={{ color: 'var(--danger)', fontSize: '0.9rem', textAlign: 'center' }}>{error}</div>}
        <div className="form-group">
          <label className="label">Номер телефона</label>
          <input className="input-field" placeholder="+7 777 000 00 00" value={phone} onChange={e => setPhone(e.target.value)} required />
        </div>
        <div className="form-group">
          <label className="label">Пароль</label>
          <input className="input-field" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }}>Войти</button>
        <div style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem' }}>
          Нет аккаунта? <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>Зарегистрироваться</Link>
        </div>
        
        <div style={{ marginTop: '2rem', padding: '1rem', background: '#f3f4f6', borderRadius: '8px', fontSize: '0.85rem' }}>
          <strong>Демо доступы:</strong><br/>
          Соискатель: +7 777 111 22 33 (пароль: password)<br/>
          Работодатель: +7 777 333 44 55 (пароль: password)
        </div>
      </form>
    </div>
  )
}
