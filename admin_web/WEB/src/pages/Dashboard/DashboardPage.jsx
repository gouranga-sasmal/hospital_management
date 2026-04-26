import { useData } from '../../hooks/useData';
import { getDashboard } from '../../api/dataProvider';
import './DashboardPage.css';

export default function DashboardPage() {
  const { data, loading } = useData(() => getDashboard());

  if (loading) return <div className="placeholder-text">Loading dashboard...</div>;

  const { kpis, doctorAppointments, recentActivity } = data;

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h2 className="page-title">Dashboard</h2>
        <span className="page-date">{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-top-row">
            <div className="kpi-icon kpi-icon--primary" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="5" width="16" height="15" rx="2" />
                <path d="M8 3v4" />
                <path d="M16 3v4" />
                <path d="M4 10h16" />
              </svg>
            </div>
            <span className={`kpi-trend ${kpis.totalBooked.trend.startsWith('+') ? 'kpi-trend--up' : 'kpi-trend--down'}`}>{kpis.totalBooked.trend}</span>
          </div>
          <span className="kpi-label">Total Booked</span>
          <span className="kpi-value">{kpis.totalBooked.value}</span>
        </div>

        <div className="kpi-card">
          <div className="kpi-top-row">
            <div className="kpi-icon kpi-icon--success" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="8" />
                <path d="M9 12.5l2 2 4-4" />
              </svg>
            </div>
            <span className={`kpi-trend ${kpis.checkedIn.trend.startsWith('+') ? 'kpi-trend--up' : 'kpi-trend--down'}`}>{kpis.checkedIn.trend}</span>
          </div>
          <span className="kpi-label">Checked In</span>
          <span className="kpi-value">{kpis.checkedIn.value}</span>
        </div>

        <div className="kpi-card">
          <div className="kpi-top-row">
            <div className="kpi-icon kpi-icon--warning" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="8" />
                <path d="M12 8v4" />
                <path d="M12 12l2.8 2" />
              </svg>
            </div>
            <span className={`kpi-trend ${kpis.pending.trend.startsWith('+') ? 'kpi-trend--up' : 'kpi-trend--down'}`}>{kpis.pending.trend}</span>
          </div>
          <span className="kpi-label">Pending</span>
          <span className="kpi-value">{kpis.pending.value}</span>
        </div>

        <div className="kpi-card">
          <div className="kpi-top-row">
            <div className="kpi-icon kpi-icon--info" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10" />
                <path d="M7 11h9" />
                <path d="M8 15c1.3 0 2.4.7 3 1.8.5 1 1.4 1.7 2.5 1.7" />
                <path d="M8 7v10" />
              </svg>
            </div>
            <span className={`kpi-trend ${kpis.revenue.trend.startsWith('+') ? 'kpi-trend--up' : 'kpi-trend--down'}`}>{kpis.revenue.trend}</span>
          </div>
          <span className="kpi-label">Revenue</span>
          <span className="kpi-value">₹{kpis.revenue.value.toLocaleString('en-IN')}</span>
        </div>
      </div>

      <div className="dashboard-grid">
        <section className="card dashboard-table-card">
          <div className="card-header">
            <h3>Today's Appointments by Doctor</h3>
            <a href="/appointments" className="view-all-link">View All</a>
          </div>

          <table className="data-table">
            <thead>
              <tr>
                <th>Doctor</th>
                <th>Specialty</th>
                <th>Status</th>
                <th>Patients</th>
                <th className="actions-head" aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {doctorAppointments.map((doc) => (
                <tr key={doc.id}>
                  <td>
                    <div className="doctor-cell">
                      <div className="avatar-sm" aria-hidden="true">{doc.name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()}</div>
                      <div>
                        <div className="cell-primary">{doc.name}</div>
                        <div className="cell-secondary">{doc.cabin}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="specialty-badge">{doc.specialty}</span></td>
                  <td><span className={`status-dot status-dot--${doc.status.toLowerCase().replace(/\s/g, '-')}`}>{doc.status}</span></td>
                  <td className="patients-cell">{doc.patients.current.toString().padStart(2, '0')} / {doc.patients.max}</td>
                  <td className="actions-cell">
                    <button type="button" className="row-action-btn" aria-label={`More actions for ${doc.name}`}>
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <circle cx="12" cy="5" r="1.8" />
                        <circle cx="12" cy="12" r="1.8" />
                        <circle cx="12" cy="19" r="1.8" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="card dashboard-activity-card">
          <h3>Recent Activity</h3>
          <ul className="activity-feed">
            {recentActivity.map((item) => (
              <li key={item.id} className="activity-item">
                <span className={`activity-dot activity-dot--${item.tone}`} />
                <div className="activity-body">
                  <span className="activity-time">{item.timestamp}</span>
                  <p className="activity-text">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
