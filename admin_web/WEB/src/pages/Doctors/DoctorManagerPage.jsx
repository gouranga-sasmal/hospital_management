import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useData } from '../../hooks/useData';
import { getDoctors, getBranches } from '../../api/dataProvider';
import './DoctorManagerPage.css';

export default function DoctorManagerPage() {
  const navigate = useNavigate();
  const { data: doctors, loading } = useData(() => getDoctors());
  const { data: branches } = useData(() => getBranches());
  const [search, setSearch] = useState('');
  const [branchFilter, setBranchFilter] = useState('');
  const [tab, setTab] = useState('Active');
  const [doctorToRemove, setDoctorToRemove] = useState(null);
  const [resolutionAction, setResolutionAction] = useState('reassign');
  const [purgeAfterArchive, setPurgeAfterArchive] = useState(false);

  useEffect(() => {
    if (!doctorToRemove) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDoctorToRemove(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [doctorToRemove]);

  const filtered = (doctors || [])
    .filter((d) => tab === 'All' || d.status === tab || (tab === 'Archived' && d.status === 'Archived'))
    .filter((d) => !branchFilter || d.branch === branchFilter)
    .filter((d) => {
      if (!search) return true;
      const q = search.toLowerCase();
      return d.name.toLowerCase().includes(q) || d.email.toLowerCase().includes(q) || d.id.toLowerCase().includes(q);
    });

  const activeCount = (doctors || []).filter((d) => d.status !== 'Archived').length;
  const archivedCount = (doctors || []).filter((d) => d.status === 'Archived').length;
  const pendingAppointments = doctorToRemove ? Math.min(doctorToRemove.patients.current + doctorToRemove.schedule.days.length, 18) : 0;
  const resolutionWindowDays = doctorToRemove ? Math.max(10, doctorToRemove.schedule.days.length * 2) : 0;

  const closeRemoveDrawer = () => {
    setDoctorToRemove(null);
    setResolutionAction('reassign');
    setPurgeAfterArchive(false);
  };

  return (
    <>
      <div className="doctor-manager-page">
        <div className="page-header">
          <div>
            <h2 className="page-title">Doctor Manager</h2>
            <p className="page-subtitle">Manage hospital medical staff, specialties and their availability schedules.</p>
          </div>
        </div>

        {/* Filter / tabs */}
        <div className="filter-bar">
          <div className="tab-group">
            <button className={`tab ${tab === 'Active' ? 'tab--active' : ''}`} type="button" onClick={() => setTab('Active')}>
              Active <span className="tab-count">{activeCount}</span>
            </button>
            <button className={`tab ${tab === 'Archived' ? 'tab--active' : ''}`} type="button" onClick={() => setTab('Archived')}>
              Archived <span className="tab-count">{archivedCount}</span>
            </button>
          </div>
          <div className="filter-controls">
            <div className="search-input">
              <span className="search-icon">🔍</span>
              <input type="text" placeholder="Search by name, email or ID..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <select className="filter-select" value={branchFilter} onChange={(e) => setBranchFilter(e.target.value)}>
              <option value="">Branch: All</option>
              {(branches || []).map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
            <Link to="/doctors/add" className="btn btn-primary">+ Add Doctor</Link>
          </div>
        </div>

        {/* Doctor Table */}
        <section className="card">
          {loading ? (
            <p className="placeholder-text">Loading doctors…</p>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Specialty</th>
                  <th>Branch</th>
                  <th>Patients</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan="6" className="placeholder-text">No doctors found</td></tr>
                ) : filtered.map((doc) => (
                  <tr key={doc.id}>
                    <td>
                      <div className="doctor-cell">
                        <div className="avatar-sm">{doc.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</div>
                        <div>
                          <div className="cell-primary">{doc.name}</div>
                          <div className="cell-secondary">{doc.email}</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="specialty-badge">{doc.specialty}</span></td>
                    <td>{doc.branch}</td>
                    <td>{doc.patients.current} / {doc.patients.max}</td>
                    <td><span className={`status-dot status-dot--${doc.status.toLowerCase()}`}>{doc.status}</span></td>
                    <td>
                      <div className="action-buttons" aria-label={`Actions for ${doc.name}`}>
                        <button type="button" className="icon-action-button" aria-label={`Edit ${doc.name}`} title="Edit doctor" onClick={() => navigate(`/doctors/edit/${doc.id}`)}>
                          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                            <path d="M4 20h4.75L19.81 8.94a1.5 1.5 0 0 0 0-2.12l-2.63-2.63a1.5 1.5 0 0 0-2.12 0L4 15.25V20Zm2-3.92 9.65-9.65 1.92 1.92-9.65 9.65H6v-1.92Z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          className="icon-action-button icon-action-button--danger"
                          aria-label={`Delete ${doc.name}`}
                          title="Delete doctor"
                          onClick={() => setDoctorToRemove(doc)}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                            <path d="M9 3h6l1 2h4v2H4V5h4l1-2Zm1 6h2v8h-2V9Zm4 0h2v8h-2V9ZM7 9h2v8H7V9Zm1 11a2 2 0 0 1-2-2V8h12v10a2 2 0 0 1-2 2H8Z" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>

      {doctorToRemove ? (
        <div className="remove-doctor-overlay" onClick={closeRemoveDrawer}>
          <aside
            className="remove-doctor-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="remove-doctor-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="remove-doctor-header">
              <h3 id="remove-doctor-title">Remove Doctor</h3>
              <button type="button" className="drawer-close-button" aria-label="Close remove doctor panel" onClick={closeRemoveDrawer}>
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M18.3 5.71 12 12l6.3 6.29-1.41 1.41L10.59 13.4 4.29 19.7 2.88 18.29 9.17 12 2.88 5.71 4.29 4.29l6.3 6.3 6.29-6.3 1.42 1.42Z" />
                </svg>
              </button>
            </div>

            <div className="remove-doctor-content">
              <div className="remove-doctor-profile">
                <div className="remove-doctor-avatar">{doctorToRemove.name.split(' ').map((name) => name[0]).join('').slice(0, 2)}</div>
                <h4>{doctorToRemove.name}</h4>
                <p>{doctorToRemove.specialty} • {doctorToRemove.branch}</p>
              </div>

              <div className="remove-doctor-alert">
                <div className="remove-doctor-alert-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d="M12 3 1 21h22L12 3Zm1 14h-2v-2h2v2Zm0-4h-2V9h2v4Z" />
                  </svg>
                </div>
                <div>
                  <h5>Pending Appointments</h5>
                  <p>
                    This doctor has {pendingAppointments} upcoming appointments scheduled for the next {resolutionWindowDays} days.
                    You must resolve these before proceeding.
                  </p>
                </div>
              </div>

              <div className="remove-doctor-section">
                <span className="remove-doctor-section-label">Resolution Actions</span>

                <button
                  type="button"
                  className={`resolution-card ${resolutionAction === 'cancel' ? 'resolution-card--selected' : ''}`}
                  onClick={() => setResolutionAction('cancel')}
                >
                  <span className="resolution-card-icon resolution-card-icon--neutral">
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      <path d="M20 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Zm0 2v.4L12 13 4 7.4V7h16ZM4 17V9.92l7.4 5.55a1 1 0 0 0 1.2 0L20 9.92V17H4Z" />
                    </svg>
                  </span>
                  <span className="resolution-card-copy">
                    <strong>Cancel & Notify</strong>
                    <small>Cancel all appointments and send SMS/Email alerts to patients.</small>
                  </span>
                  <span className={`resolution-check ${resolutionAction === 'cancel' ? 'resolution-check--active' : ''}`} aria-hidden="true">
                    <svg viewBox="0 0 24 24" focusable="false">
                      <path d="m9.55 16.6-4.24-4.25 1.41-1.41 2.83 2.83 7.73-7.72 1.41 1.41-9.14 9.14Z" />
                    </svg>
                  </span>
                </button>

                {/* <button
                  type="button"
                  className={`resolution-card ${resolutionAction === 'reassign' ? 'resolution-card--selected' : ''}`}
                  onClick={() => setResolutionAction('reassign')}
                >
                  <span className="resolution-card-icon resolution-card-icon--primary">
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      <path d="M7 7h11.17l-3.58-3.59L16 2l6 6-6 6-1.41-1.41L18.17 9H7V7Zm10 10H5.83l3.58 3.59L8 22l-6-6 6-6 1.41 1.41L5.83 15H17v2Z" />
                    </svg>
                  </span>
                  <span className="resolution-card-copy">
                    <strong>Reassign Patients</strong>
                    <small>Transfer all upcoming bookings to another available {doctorToRemove.specialty} specialist.</small>
                  </span>
                  <span className={`resolution-check ${resolutionAction === 'reassign' ? 'resolution-check--active' : ''}`} aria-hidden="true">
                    <svg viewBox="0 0 24 24" focusable="false">
                      <path d="m9.55 16.6-4.24-4.25 1.41-1.41 2.83 2.83 7.73-7.72 1.41 1.41-9.14 9.14Z" />
                    </svg>
                  </span>
                </button> */}

                <label className="archive-option">
                  <input type="checkbox" checked={purgeAfterArchive} onChange={(event) => setPurgeAfterArchive(event.target.checked)} />
                  <span>Mark account for permanent deletion after 30 days of archival. All records will be wiped.</span>
                </label>
              </div>
            </div>

            <div className="remove-doctor-footer">
              <button type="button" className="remove-proceed-button">Proceed with Removal</button>
              <button type="button" className="remove-cancel-button" onClick={closeRemoveDrawer}>Cancel</button>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
