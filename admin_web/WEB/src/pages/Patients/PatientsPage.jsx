import { useState } from 'react';
import { useData } from '../../hooks/useData';
import { getPatients } from '../../api/dataProvider';

export default function PatientsPage() {
  const { data: patients, loading } = useData(() => getPatients());
  const [search, setSearch] = useState('');

  const filtered = (patients || []).filter((p) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.email.toLowerCase().includes(q);
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h2 className="page-title" style={{ margin: 0, fontSize: 24, fontWeight: 700, color: 'var(--color-text-strong)' }}>
          Patients
        </h2>
        <input
          type="text"
          placeholder="Search patients..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ height: 38, padding: '0 12px', border: '1px solid var(--color-border-default)', borderRadius: 8, fontSize: 14, width: 260 }}
        />
      </div>
      <div className="card" style={{
        background: 'var(--color-bg-surface)',
        borderRadius: 'var(--radius-md)',
        padding: 20,
        boxShadow: 'var(--shadow-2)',
      }}>
        {loading ? <p className="placeholder-text">Loading patients…</p> : (
          <table className="data-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: 12, fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', borderBottom: '1px solid var(--color-border-default)' }}>Patient ID</th>
                <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: 12, fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', borderBottom: '1px solid var(--color-border-default)' }}>Name</th>
                <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: 12, fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', borderBottom: '1px solid var(--color-border-default)' }}>Gender</th>
                <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: 12, fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', borderBottom: '1px solid var(--color-border-default)' }}>Age</th>
                <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: 12, fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', borderBottom: '1px solid var(--color-border-default)' }}>Phone</th>
                <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: 12, fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', borderBottom: '1px solid var(--color-border-default)' }}>Email</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan="6" className="placeholder-text">No patients found</td></tr>
              ) : filtered.map((p) => (
                <tr key={p.id} style={{ borderBottom: '1px solid var(--color-border-default)' }}>
                  <td style={{ padding: '14px 16px', fontSize: 14, fontWeight: 600 }}>{p.id}</td>
                  <td style={{ padding: '14px 16px', fontSize: 14 }}>{p.name}</td>
                  <td style={{ padding: '14px 16px', fontSize: 14 }}>{p.gender}</td>
                  <td style={{ padding: '14px 16px', fontSize: 14 }}>{p.age}</td>
                  <td style={{ padding: '14px 16px', fontSize: 14 }}>{p.phone}</td>
                  <td style={{ padding: '14px 16px', fontSize: 14, color: 'var(--color-text-muted)' }}>{p.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
