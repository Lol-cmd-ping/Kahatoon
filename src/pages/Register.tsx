import React, { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'

export default function Register() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const initialRole = searchParams.get('role') === 'EMPLOYER' ? 'EMPLOYER' : 'CANDIDATE'
  const [form, setForm] = useState({
    name: '',
    phone: '',
    password: '',
    role: initialRole,
    city: '',
    district: '',
    skills: '',
    telegramId: '',
    companyName: '',
    experienceLevel: 'Без опыта'
  })
  const [error, setError] = useState('')

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    const body = {
      ...form,
      skills: form.skills ? form.skills.split(',').map(s => s.trim()) : []
    }

    const res = await fetch('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(body)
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
      setError(data.error || 'Ошибка регистрации')
    }
  }

  return (
    <div style={{ maxWidth: '500px', margin: '4rem auto' }}>
      <h1 className="page-title text-center">Регистрация</h1>
      <form className="card flex-col gap-4" onSubmit={handleRegister}>
        {error && <div style={{ color: 'var(--danger)', fontSize: '0.9rem', textAlign: 'center' }}>{error}</div>}
        
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          <label style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', padding: '0.75rem', border: '1px solid var(--secondary)', borderRadius: '8px', background: form.role === 'CANDIDATE' ? '#eff6ff' : 'transparent' }}>
            <input type="radio" checked={form.role === 'CANDIDATE'} onChange={() => setForm({...form, role: 'CANDIDATE'})} />
            Я Соискатель
          </label>
          <label style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', padding: '0.75rem', border: '1px solid var(--secondary)', borderRadius: '8px', background: form.role === 'EMPLOYER' ? '#eff6ff' : 'transparent' }}>
            <input type="radio" checked={form.role === 'EMPLOYER'} onChange={() => setForm({...form, role: 'EMPLOYER'})} />
            Я Работодатель
          </label>
        </div>

        {form.role === 'CANDIDATE' ? (
          <>
            <div className="form-group">
              <label className="label">Ваше ФИО</label>
              <input className="input-field" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
            </div>
            <div className="form-group">
              <label className="label">Опыт работы</label>
              <select className="input-field" value={form.experienceLevel} onChange={e => setForm({...form, experienceLevel: e.target.value})}>
                <option value="Без опыта">Без опыта</option>
                <option value="JUNIOR">От 1 до 3 лет</option>
                <option value="MIDDLE">От 3 до 6 лет</option>
                <option value="SENIOR">Более 6 лет</option>
              </select>
            </div>
          </>
        ) : (
          <>
            <div className="form-group">
              <label className="label">ФИО представителя</label>
              <input className="input-field" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
            </div>
            <div className="form-group">
              <label className="label">Название ТОО / ИП</label>
              <input className="input-field" value={form.companyName} onChange={e => setForm({...form, companyName: e.target.value})} required />
            </div>
          </>
        )}
        
        <div className="form-group">
          <label className="label">Номер телефона</label>
          <input className="input-field" placeholder="+7 777 000 00 00" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required />
        </div>

        <div className="form-group">
          <label className="label">Пароль</label>
          <input className="input-field" type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
        </div>

        <div className="form-group">
          <label className="label">Telegram ID (например: @username)</label>
          <input className="input-field" placeholder="@" value={form.telegramId} onChange={e => setForm({...form, telegramId: e.target.value})} required />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label className="label">Город</label>
            <input className="input-field" value={form.city} onChange={e => setForm({...form, city: e.target.value})} required />
          </div>
          <div className="form-group">
            <label className="label">Район / Мкр</label>
            <input className="input-field" value={form.district} onChange={e => setForm({...form, district: e.target.value})} required />
          </div>
        </div>

        {form.role === 'CANDIDATE' && (
          <div className="form-group">
            <label className="label">Ваши навыки (через запятую)</label>
            <input className="input-field" placeholder="Официант, Касса, Excel" value={form.skills} onChange={e => setForm({...form, skills: e.target.value})} />
          </div>
        )}

        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem', marginTop: '1rem' }}>Зарегистрироваться</button>
        <div style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem' }}>
          Уже есть аккаунт? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Войти</Link>
        </div>
      </form>
    </div>
  )
}
