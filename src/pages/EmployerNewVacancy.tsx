import React, { useState, useEffect } from 'react'
import { useNavigate, Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function EmployerNewVacancy() {
  const navigate = useNavigate()
  const { id } = useParams()
  const employerId = localStorage.getItem('userId') || localStorage.getItem('employerId')
  const [form, setForm] = useState({
    title: 'Бариста',
    description: 'Нужен бариста в кофейню с опытом работы от 1 года.',
    sphere: 'HoReCa',
    city: 'Актау',
    district: '12 мкр',
    address: '',
    employmentType: 'FULL_TIME',
    salary: '250000 KZT',
    requiredSkills: 'coffee, cashier, communication',
    experienceLevel: 'JUNIOR'
  })

  useEffect(() => {
    if (id) {
      fetch(`/api/vacancies/${id}`)
        .then(r => r.json())
        .then(data => {
          setForm({
            title: data.title,
            description: data.description,
            sphere: data.sphere,
            city: data.city || 'Актау',
            district: data.district,
            address: data.address || '',
            employmentType: data.employmentType,
            salary: data.salary,
            requiredSkills: data.requiredSkills ? data.requiredSkills.join(', ') : '',
            experienceLevel: data.experienceLevel
          })
        })
    }
  }, [id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const body = {
      ...form,
      employerId,
      requiredSkills: form.requiredSkills.split(',').map(s => s.trim()).filter(Boolean)
    }

    if (id) {
      await fetch(`/api/vacancies/${id}`, {
        method: 'PUT',
        body: JSON.stringify(body)
      })
    } else {
      await fetch('/api/vacancies', {
        method: 'POST',
        body: JSON.stringify(body)
      })
    }
    navigate('/employer/vacancies')
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="mb-4">
        <Link to="/employer/vacancies" className="flex items-center gap-2 text-muted mb-2"><ArrowLeft size={16}/> К списку вакансий</Link>
        <h1 className="page-title">{id ? 'Редактировать вакансию' : 'Создать вакансию'}</h1>
      </div>

      <form className="card flex-col gap-4" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label className="label">Название</label>
            <input className="input-field" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} />
          </div>
          <div className="form-group">
            <label className="label">Сфера</label>
            <input className="input-field" value={form.sphere} onChange={e => setForm({...form, sphere: e.target.value})} required style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} />
          </div>
        </div>

        <div className="form-group">
          <label className="label">Описание</label>
          <textarea className="input-field" style={{ minHeight: '100px', resize: 'vertical', width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} value={form.description} onChange={e => setForm({...form, description: e.target.value})} required />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label className="label">Город</label>
            <input className="input-field" value={form.city} onChange={e => setForm({...form, city: e.target.value})} required style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} />
          </div>
          <div className="form-group">
            <label className="label">Район / Мкр</label>
            <input className="input-field" value={form.district} onChange={e => setForm({...form, district: e.target.value})} required style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} />
          </div>
          <div className="form-group">
            <label className="label">Точный адрес</label>
            <input className="input-field" value={form.address} onChange={e => setForm({...form, address: e.target.value})} style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label className="label">Занятость</label>
            <select className="input-field" value={form.employmentType} onChange={e => setForm({...form, employmentType: e.target.value})} style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}>
              <option value="FULL_TIME">Полная</option>
              <option value="PART_TIME">Частичная</option>
            </select>
          </div>
          <div className="form-group">
            <label className="label">Опыт работы</label>
            <select className="input-field" value={form.experienceLevel} onChange={e => setForm({...form, experienceLevel: e.target.value})} style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}>
              <option value="Без опыта">Без опыта</option>
              <option value="JUNIOR">От 1 до 3 лет</option>
              <option value="MIDDLE">От 3 до 6 лет</option>
              <option value="SENIOR">Более 6 лет</option>
            </select>
          </div>
          <div className="form-group">
            <label className="label">Зарплата</label>
            <input className="input-field" value={form.salary} onChange={e => setForm({...form, salary: e.target.value})} required style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} />
          </div>
        </div>

        <div className="form-group">
          <label className="label">Требуемые навыки (через запятую)</label>
          <input className="input-field" value={form.requiredSkills} onChange={e => setForm({...form, requiredSkills: e.target.value})} required style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} />
        </div>

        <button type="submit" className="btn btn-primary mt-4" style={{ alignSelf: 'flex-start', padding: '0.75rem 1.5rem' }}>
          {id ? 'Сохранить изменения' : 'Создать вакансию'}
        </button>
      </form>
    </div>
  )
}
