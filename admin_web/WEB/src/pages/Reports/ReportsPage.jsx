export default function ReportsPage() {
  return (
    <div className="reports-page" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <h2 className="page-title" style={{ margin: 0, fontSize: 24, fontWeight: 700, color: 'var(--color-text-strong)' }}>
        Reports
      </h2>
      <div className="card" style={{
        background: 'var(--color-bg-surface)',
        borderRadius: 'var(--radius-md)',
        padding: 20,
        boxShadow: 'var(--shadow-2)',
        textAlign: 'center',
        color: 'var(--color-text-faint)',
        minHeight: 300,
        display: 'grid',
        placeItems: 'center',
      }}>
        <p>Reports and analytics will be implemented here</p>
      </div>
    </div>
  );
}
