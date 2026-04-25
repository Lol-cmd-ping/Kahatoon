export default function MatchBadge({ score }: { score: number }) {
  let color = 'var(--primary)';
  if (score >= 90) color = '#10b981';
  else if (score >= 70) color = '#f59e0b';
  else color = '#ef4444';

  return (
    <div 
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '0.25rem 0.5rem',
        borderRadius: '9999px',
        backgroundColor: `${color}20`,
        color: color,
        fontWeight: 600,
        fontSize: '0.85rem'
      }}
    >
      Совпадение {score}%
    </div>
  );
}