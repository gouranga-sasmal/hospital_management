import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../hooks/useData';
import { getAppointments, getDoctors } from '../../api/dataProvider';
import './AppointmentsPage.css';

const PAGE_SIZE = 10;

const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAY_NAMES = ['S','M','T','W','T','F','S'];
const DOCTOR_AVATAR_PALETTE = [
  { bg: '#dbeafe', color: '#1d4ed8' },
  { bg: '#ede9fe', color: '#6d28d9' },
  { bg: '#dcfce7', color: '#15803d' },
  { bg: '#ffedd5', color: '#c2410c' },
  { bg: '#fce7f3', color: '#be185d' },
];

function ChevronLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M15.5 19 8.5 12l7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function ChevronRightIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m8.5 19 7-7-7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="m20 20-3.4-3.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 3v4M16 3v4M3 10h18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="13" height="13">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </svg>
  );
}
function KebabIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="5" r="1.8" fill="currentColor" />
      <circle cx="12" cy="12" r="1.8" fill="currentColor" />
      <circle cx="12" cy="19" r="1.8" fill="currentColor" />
    </svg>
  );
}
function EmptyStateIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 3v4M16 3v4M3 10h18M9 14h6M9 17h4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function getInitials(name) {
  return name.split(' ').filter(Boolean).map((p) => p[0]).join('').slice(0, 2).toUpperCase();
}

function MiniCalendar({ selectedDate, onSelectDate, appointmentsByDate }) {
  const parseSelected = () => {
    const d = new Date(selectedDate + 'T00:00:00');
    return { year: d.getFullYear(), month: d.getMonth() };
  };
  const [viewMonth, setViewMonth] = useState(parseSelected);

  useEffect(() => {
    const d = new Date(selectedDate + 'T00:00:00');
    setViewMonth({ year: d.getFullYear(), month: d.getMonth() });
  }, [selectedDate]);

  const prevMonth = () => setViewMonth((v) => v.month === 0 ? { year: v.year - 1, month: 11 } : { ...v, month: v.month - 1 });
  const nextMonth = () => setViewMonth((v) => v.month === 11 ? { year: v.year + 1, month: 0 } : { ...v, month: v.month + 1 });

  const daysInMonth = new Date(viewMonth.year, viewMonth.month + 1, 0).getDate();
  const firstDow = new Date(viewMonth.year, viewMonth.month, 1).getDay();
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div className="mini-calendar">
      <div className="mini-cal-header">
        <button type="button" className="mini-cal-nav" onClick={prevMonth} aria-label="Previous month"><ChevronLeftIcon /></button>
        <span className="mini-cal-title">{MONTH_NAMES[viewMonth.month]} {viewMonth.year}</span>
        <button type="button" className="mini-cal-nav" onClick={nextMonth} aria-label="Next month"><ChevronRightIcon /></button>
      </div>
      <div className="mini-cal-grid">
        {DAY_NAMES.map((d, i) => <div key={i} className="mini-cal-dayname">{d}</div>)}
        {Array.from({ length: firstDow }, (_, i) => <div key={`b${i}`} />)}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const iso = `${viewMonth.year}-${String(viewMonth.month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const count = appointmentsByDate[iso] || 0;
          const dotClass = count >= 11 ? 'dot--many' : count >= 6 ? 'dot--medium' : count > 0 ? 'dot--few' : '';
          return (
            <button
              key={day} type="button"
              className={`mini-cal-day ${iso === selectedDate ? 'mini-cal-day--selected' : ''} ${iso === today && iso !== selectedDate ? 'mini-cal-day--today' : ''}`}
              onClick={() => onSelectDate(iso)}
            >
              {day}
              {count > 0 && <span className={`mini-cal-dot ${dotClass}`} />}
            </button>
          );
        })}
      </div>
      <div className="mini-cal-legend">
        <span><span className="mini-cal-dot dot--few" /> 1–5 appts</span>
        <span><span className="mini-cal-dot dot--medium" /> 6–10 appts</span>
        <span><span className="mini-cal-dot dot--many" /> 11+ appts</span>
      </div>
    </div>
  );
}

export default function AppointmentsPage() {
  const navigate = useNavigate();
  const [date, setDate] = useState('2025-01-15');
  const [doctorFilter, setDoctorFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(new Set());

  const { data: allAppointments, loading } = useData(() => getAppointments(), []);
  const { data: doctors } = useData(() => getDoctors());

  const appointmentsByDate = useMemo(() => {
    const map = {};
    (allAppointments || []).forEach((a) => { map[a.date] = (map[a.date] || 0) + 1; });
    return map;
  }, [allAppointments]);

  const filtered = useMemo(() => {
    let list = allAppointments || [];
    if (date) list = list.filter((a) => a.date === date);
    if (doctorFilter) list = list.filter((a) => a.doctorId === doctorFilter);
    if (statusFilter) list = list.filter((a) => a.status === statusFilter);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((a) => a.patientName.toLowerCase().includes(q) || a.doctorName.toLowerCase().includes(q));
    }
    return list;
  }, [allAppointments, date, doctorFilter, statusFilter, search]);

  const statusCounts = useMemo(() => {
    const counts = { Completed: 0, Scheduled: 0, 'In Progress': 0, Missed: 0 };
    filtered.forEach((a) => { if (counts[a.status] !== undefined) counts[a.status]++; });
    return counts;
  }, [filtered]);

  const doctorCounts = useMemo(() => {
    const map = {};
    (allAppointments || []).filter((a) => a.date === date).forEach((a) => {
      map[a.doctorId] = (map[a.doctorId] || 0) + 1;
    });
    return map;
  }, [allAppointments, date]);

  const totalDayAppts = (allAppointments || []).filter((a) => a.date === date).length;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const selectDate = (iso) => { setDate(iso); setPage(1); setSelected(new Set()); };
  const shiftDate = (days) => {
    const d = new Date(date);
    d.setDate(d.getDate() + days);
    selectDate(d.toISOString().slice(0, 10));
  };

  const fmtDate = (iso) => {
    const d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
  };

  const statusTone = { 'In Progress': 'warning', Scheduled: 'info', Completed: 'success', Cancelled: 'danger' };
  const typeTone = { 'First Visit': 'first-visit', 'Follow-up': 'follow-up', Consultation: 'consultation' };

  const toggleRow = (id) => {
    setSelected((prev) => { const next = new Set(prev); next.has(id) ? next.delete(id) : next.add(id); return next; });
  };
  const allPageSelected = paged.length > 0 && paged.every((a) => selected.has(a.id));
  const toggleAll = () => {
    if (allPageSelected) {
      setSelected((prev) => { const next = new Set(prev); paged.forEach((a) => next.delete(a.id)); return next; });
    } else {
      setSelected((prev) => { const next = new Set(prev); paged.forEach((a) => next.add(a.id)); return next; });
    }
  };

  return (
    <div className="appointments-page">
      <div className="appt-layout">

        {/* ── Sidebar ── */}
        <aside className="appt-sidebar">
          <MiniCalendar selectedDate={date} onSelectDate={selectDate} appointmentsByDate={appointmentsByDate} />

          <div className="sidebar-section">
            <p className="sidebar-label">FILTER BY DOCTOR</p>
            <button
              type="button"
              className={`doctor-filter-item ${!doctorFilter ? 'doctor-filter-item--active' : ''}`}
              onClick={() => { setDoctorFilter(''); setPage(1); }}
            >
              <span className="dfi-avatar dfi-avatar--all">ALL</span>
              <span className="dfi-name">All Doctors</span>
              <span className="dfi-count">{totalDayAppts}</span>
            </button>
            {(doctors || []).map((d, idx) => {
              const palette = DOCTOR_AVATAR_PALETTE[idx % DOCTOR_AVATAR_PALETTE.length];
              return (
                <button
                  key={d.id} type="button"
                  className={`doctor-filter-item ${doctorFilter === d.id ? 'doctor-filter-item--active' : ''}`}
                  onClick={() => { setDoctorFilter(d.id); setPage(1); }}
                >
                  <span className="dfi-avatar" style={{ background: palette.bg, color: palette.color }}>{getInitials(d.name)}</span>
                  <span className="dfi-name">{d.name}</span>
                  <span className="dfi-count">{doctorCounts[d.id] || 0}</span>
                </button>
              );
            })}
          </div>

          <div className="sidebar-section">
            <p className="sidebar-label">DOCTOR AVAILABILITY</p>
            <p className="sidebar-note">
              If a doctor is unavailable on the selected date, select their appointments and use bulk cancel below.
            </p>
            <button type="button" className="select-all-btn" onClick={() => setSelected(new Set(paged.map((a) => a.id)))}>
              Select all for a doctor to bulk cancel
            </button>
          </div>
        </aside>

        {/* ── Main ── */}
        <main className="appt-main">
          <div className="appt-main-header">
            <h2 className="page-title">Appointments Management</h2>
            <div className="branch-badge">
              <PinIcon />
              Apollo Haldia Branch
            </div>
          </div>

          {/* Toolbar */}
          <div className="appt-toolbar">
            <div className="toolbar-left">
              <div className="date-navigator">
                <button type="button" className="date-nav-btn" onClick={() => shiftDate(-1)} aria-label="Previous date"><ChevronLeftIcon /></button>
                <span className="date-label"><CalendarIcon />{fmtDate(date)}</span>
                <button type="button" className="date-nav-btn" onClick={() => shiftDate(1)} aria-label="Next date"><ChevronRightIcon /></button>
              </div>
              <div className="status-summary">
                <span className="status-pill status-pill--total">{filtered.length} appointments</span>
                <span className="status-pill status-pill--success">Completed: {statusCounts.Completed}</span>
                <span className="status-pill status-pill--info">Scheduled: {statusCounts.Scheduled}</span>
                <span className="status-pill status-pill--warning">In Progress: {statusCounts['In Progress']}</span>
                <span className="status-pill status-pill--danger">Missed: {statusCounts.Missed}</span>
              </div>
            </div>
            <div className="toolbar-right">
              <div className="search-input">
                <span className="search-icon"><SearchIcon /></span>
                <input type="text" placeholder="Search patient or doctor..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
              </div>
              <div className="select-wrap">
                <select className="filter-select" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
                  <option value="">All Status</option>
                  <option>Scheduled</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                  <option>Cancelled</option>
                </select>
              </div>
              <button type="button" className="new-appointment-btn" onClick={() => navigate('/appointments/new')}>+ New Appointment</button>
            </div>
          </div>

          {/* Bulk Cancel Banner */}
          {selected.size > 0 && (
            <div className="bulk-banner">
              <span className="bulk-banner-text">
                {selected.size} appointment{selected.size !== 1 ? 's' : ''} selected — bulk cancel will notify patients via SMS
              </span>
              <div className="bulk-banner-actions">
                <button type="button" className="bulk-clear-btn" onClick={() => setSelected(new Set())}>Clear</button>
                <button type="button" className="bulk-cancel-btn">Cancel Selected Appointments</button>
              </div>
            </div>
          )}

          {/* Table */}
          <section className="card appointments-table-card">
            {loading ? (
              <p className="placeholder-text">Loading appointments…</p>
            ) : (
              <>
                <table className="data-table appointments-table">
                  <thead>
                    <tr>
                      <th className="col-check">
                        <input type="checkbox" checked={allPageSelected} onChange={toggleAll} aria-label="Select all on page" />
                      </th>
                      <th>Token</th>
                      <th>Patient</th>
                      <th>Doctor</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paged.map((apt, idx) => {
                      const isSelected = selected.has(apt.id);
                      const token = String((page - 1) * PAGE_SIZE + idx + 1).padStart(2, '0');
                      return (
                        <tr key={apt.id} className={isSelected ? 'row--selected' : ''}>
                          <td className="col-check">
                            <input type="checkbox" checked={isSelected} onChange={() => toggleRow(apt.id)} aria-label={`Select ${apt.patientName}`} />
                          </td>
                          <td className="cell-token">#{token}</td>
                          <td>
                            <div className="patient-cell">
                              <div className="avatar-sm">{getInitials(apt.patientName)}</div>
                              <div>
                                <div className="cell-primary">{apt.patientName}</div>
                                <div className="cell-secondary">{apt.patientPhone}</div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className="cell-primary">{apt.doctorName}</div>
                            <div className="specialty-badge">{apt.doctorSpecialty}</div>
                          </td>
                          <td>
                            <span className={`appointment-type appointment-type--${typeTone[apt.type] || 'consultation'}`}>{apt.type}</span>
                          </td>
                          <td>
                            <span className={`appointment-status appointment-status--${statusTone[apt.status] || 'info'}`}>{apt.status}</span>
                          </td>
                          <td>
                            <div className="action-group">
                              {apt.status === 'Scheduled' && (
                                <>
                                  <button type="button" className="check-in-btn">Check In</button>
                                  <button type="button" className="row-menu-btn" aria-label="More actions"><KebabIcon /></button>
                                </>
                              )}
                              {apt.status === 'In Progress' && (
                                <button type="button" className="inline-action-btn">Details</button>
                              )}
                              {apt.status === 'Completed' && (
                                <button type="button" className="inline-action-btn">View Report</button>
                              )}
                              {apt.status === 'Cancelled' && (
                                <button type="button" className="inline-action-btn">Details</button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {paged.length === 0 && (
                  <div className="appointments-empty-state">
                    <div className="empty-icon"><EmptyStateIcon /></div>
                    <h3>No appointments found</h3>
                    <p>Try adjusting your filters or navigating to a different date.</p>
                  </div>
                )}
              </>
            )}
          </section>

          {/* Pagination */}
          <div className="pagination">
            <span className="pagination-info">Showing {paged.length} of {filtered.length} appointments</span>
            <div className="pagination-controls">
              <button type="button" className="pagination-btn pagination-btn--icon" disabled={page <= 1} onClick={() => setPage(page - 1)} aria-label="Previous page">
                <ChevronLeftIcon />
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button key={i + 1} type="button" className={`pagination-btn ${page === i + 1 ? 'pagination-btn--active' : ''}`} onClick={() => setPage(i + 1)}>{i + 1}</button>
              ))}
              <button type="button" className="pagination-btn pagination-btn--icon" disabled={page >= totalPages} onClick={() => setPage(page + 1)} aria-label="Next page">
                <ChevronRightIcon />
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
