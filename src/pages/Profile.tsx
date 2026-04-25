import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Send } from 'lucide-react'
import { User } from '../mockApi'

export default function Profile() {
  const navigate = useNavigate()
  const userId = localStorage.getItem('userId')
  const [user, setUser] = useState<User | null>(null)
  
  const [form, setForm] = useState({
    name: '',
    phone: '',
    telegramId: '',
    city: '',
    district: '',
    skills: '',
    companyName: '',
    experienceLevel: 'Без опыта'
  })

  useEffect(() => {
    if (!userId) {
      navigate('/login')
      return
    }
    fetch(`/api/users/${userId}`)
      .then(res => res.json())
      .then(data => {
        setUser(data)
        setForm({
          name: data.name,
          phone: data.phone || '',
          telegramId: data.telegramId || '',
          city: data.city || '',
          district: data.district || '',
          skills: data.skills ? data.skills.join(', ') : '',
          companyName: data.companyName || '',
          experienceLevel: data.experienceLevel || 'Без опыта'
        })
      })
  }, [userId, navigate])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!userId) return

    const body = {
      ...form,
      skills: form.skills ? form.skills.split(',').map(s => s.trim()).filter(Boolean) : []
    }

    const res = await fetch(`/api/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(body)
    })

    if (res.ok) {
      alert('Профиль успешно обновлен!')
      localStorage.setItem('userName', form.name)
    }
  }

  if (!user) return <div className="text-center mt-8">Загрузка...</div>

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div className="mb-4">
        <Link to={user.role === 'CANDIDATE' ? '/candidate' : '/employer'} className="flex items-center gap-2 text-muted mb-2"><ArrowLeft size={16}/> Вернуться в кабинет</Link>
        <h1 className="page-title">Мой профиль</h1>
      </div>

      <form className="card flex-col gap-4" onSubmit={handleSubmit}>
        {user.role === 'CANDIDATE' ? (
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
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label className="label">Номер телефона</label>
            <input className="input-field" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required />
          </div>
          <div className="form-group">
            <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Send size={14} color="#0088cc" /> Telegram ID</label>
            <input className="input-field" placeholder="@username" value={form.telegramId} onChange={e => setForm({...form, telegramId: e.target.value})} required />
          </div>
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

        {user.role === 'CANDIDATE' && (
          <div className="form-group">
            <label className="label">Ваши навыки (через запятую)</label>
            <input className="input-field" value={form.skills} onChange={e => setForm({...form, skills: e.target.value})} />
          </div>
        )}

        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem', marginTop: '1rem' }}>Сохранить изменения</button>
      </form>
    </div>
  )
}
