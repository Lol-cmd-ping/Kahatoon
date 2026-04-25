export default function ApplicationStatusControl({ status, onChange }: { status: string, onChange: (s: string) => void }) {
  let color = 'var(--text-main)';
  if (status === 'ACCEPTED') color = 'var(--success)';
  if (status === 'REJECTED') color = 'var(--danger)';
  if (status === 'CONTACTED') color = 'var(--primary)';

  return (
    <select 
      value={status} 
      onChange={(e) => onChange(e.target.value)}
      style={{ padding: '0.5rem', borderRadius: '4px', border: `1px solid ${color}`, color: color, fontWeight: 600, outline: 'none' }}
    >
      <option value="PENDING">Ожидает</option>
      <option value="CONTACTED">Связь установлена</option>
      <option value="ACCEPTED">Принят</option>
      <option value="REJECTED">Отказ</option>
    </select>
  )
}
