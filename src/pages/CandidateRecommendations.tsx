import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import VacancyCard from '../components/VacancyCard'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { Vacancy } from '../mockApi'

export default function CandidateRecommendations() {
  const candidateId = localStorage.getItem('userId') || localStorage.getItem('candidateId')
  const [vacancies, setVacancies] = useState<Vacancy[]>([])

  useEffect(() => {
    if (candidateId) {
      fetch(`/api/recommendations?candidateId=${candidateId}`)
        .then(r => r.json())
        .then(data => setVacancies(data))
    }
  }, [candidateId])

  const handleApply = async (id: string) => {
    await fetch('/api/applications', {
      method: 'POST',
      body: JSON.stringify({ vacancyId: id, candidateId, message: 'Отклик по рекомендации ИИ' })
    });
    alert('Вы успешно откликнулись на вакансию!');
  }

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/candidate" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', textDecoration: 'none' }}><ArrowLeft size={16}/> В кабинет</Link>
      </div>
      <h1 className="page-title">Рекомендации ИИ</h1>
      <p className="page-subtitle">Эти вакансии лучше всего подходят вам на основе ваших навыков и локации.</p>

      {vacancies.length > 0 && (
        <div className="card" style={{ background: 'linear-gradient(135deg, #eff6ff 0%, #e0e7ff 100%)', border: '1px solid #bfdbfe', marginTop: '1.5rem' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e40af', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={20} /> AI Анализ: Где выгоднее?
          </h2>
          {(() => {
            const parseSalary = (s: string) => {
              const nums = s.match(/\d+/g);
              return nums ? parseInt(nums.join(''), 10) : 0;
            }
            const sortedBySalary = [...vacancies].sort((a, b) => parseSalary(b.salary) - parseSalary(a.salary));
            const highestSalary = sortedBySalary[0];
            const sortedByMatch = [...vacancies].sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
            const bestMatch = sortedByMatch[0];

            return (
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.95rem' }}>
                <li>
                  <strong style={{ color: '#1e3a8a' }}>💰 Максимальная выгода:</strong> Вакансия <b>{highestSalary.title}</b> предлагает лучшую зарплату ({highestSalary.salary}). 
                  {highestSalary.experienceLevel === 'Без опыта' ? ' Идеально, так как не требует опыта!' : ` Требуется опыт: ${highestSalary.experienceLevel}.`}
                </li>
                {highestSalary.id !== bestMatch.id && (
                  <li>
                    <strong style={{ color: '#1e3a8a' }}>⭐ Лучшее совпадение:</strong> Вакансия <b>{bestMatch.title}</b> подходит вам на {bestMatch.matchScore}%. 
                    Здесь ваши навыки будут наиболее востребованы, что гарантирует комфортную работу.
                  </li>
                )}
                <li style={{ marginTop: '0.5rem', paddingTop: '0.75rem', borderTop: '1px solid #bfdbfe' }}>
                  <strong style={{ color: '#1e3a8a' }}>Окончательный вердикт ИИ:</strong> Если вам важен быстрый заработок — выбирайте <b>{highestSalary.title}</b>. Если хотите развиваться по специальности с комфортом и минимумом стресса — подавайтесь на <b>{bestMatch.title}</b>.
                </li>
              </ul>
            )
          })()}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem' }}>
        {vacancies.map(v => (
          <VacancyCard key={v.id} vacancy={v} onApply={handleApply} />
        ))}
        {vacancies.length === 0 && <div className="text-muted">Пока нет рекомендаций.</div>}
      </div>
    </div>
  )
}
