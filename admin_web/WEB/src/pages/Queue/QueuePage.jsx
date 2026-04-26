import { useMemo } from 'react';
import { useData } from '../../hooks/useData';
import { getQueue } from '../../api/dataProvider';
import './QueuePage.css';

const stageConfig = [
  { id: 'waiting', title: 'Waiting to be Seen' },
  { id: 'with-doctor', title: 'With Doctor' },
  { id: 'billing', title: 'Billing / Pharmacy' },
];

export default function QueuePage() {
  const { data: queue, loading } = useData(() => getQueue());

  const columns = useMemo(() => {
    return stageConfig.map((col) => ({
      ...col,
      cards: (queue || []).filter((q) => q.stage === col.id),
    }));
  }, [queue]);

  return (
    <div className="queue-page">
      <div className="queue-header">
        <div className="queue-title-row">
          <h2 className="page-title">Today's Queue</h2>
          <span className="live-badge">● LIVE</span>
          <span className="auto-update-text">Auto-updating every 60s</span>
        </div>
        <div className="queue-controls">
          <select className="filter-select"><option>Central Branch</option></select>
          <select className="filter-select"><option>All Specialties</option></select>
          <div className="view-toggle">
            <button type="button" className="toggle-btn toggle-btn--active">Board</button>
            <button type="button" className="toggle-btn">List</button>
          </div>
        </div>
      </div>

      {loading ? <p className="placeholder-text">Loading queue…</p> : (
        <div className="queue-board">
          {columns.map((col) => (
            <div key={col.id} className="queue-column">
              <div className="queue-column-header">
                <span className="queue-column-title">{col.title}</span>
                <span className="queue-column-count">{col.cards.length}</span>
                <span className="queue-column-options">...</span>
              </div>
              <div className="queue-column-body">
                {col.cards.length === 0 ? (
                  <p className="placeholder-text">No items</p>
                ) : col.cards.map((card) => (
                  <div key={card.id} className={`queue-card queue-card--${col.id}`}>
                    <div className="queue-card-header">
                      <span className="queue-card-token">{card.id}</span>
                      <div className="queue-card-wait-container">
                        {card.waitTime && <span className={`queue-card-wait ${parseInt(card.waitTime) > 30 ? 'queue-card-wait--long' : ''}`}>Wait: {card.waitTime}</span>}
                        {card.appointmentTime && <span className="queue-card-time">⏱ {card.appointmentTime}</span>}
                      </div>
                    </div>
                    <div className="queue-card-name">{card.patientName}</div>
                    <div className="queue-card-reason">{card.reason}</div>
                    <div className="queue-card-footer-info">
                      {card.doctorName && <div className="queue-card-doctor">👤 {card.doctorName}</div>}
                      {card.billingNote && <div className="queue-card-note">📋 {card.billingNote}</div>}
                    </div>
                    <div className="queue-card-actions">
                      {col.id === 'waiting' && <button type="button" className="btn btn-primary">Send to Doctor</button>}
                      {col.id === 'with-doctor' && <button type="button" className="btn btn-secondary">Mark Completed</button>}
                      {col.id === 'billing' && <button type="button" className="btn btn-dark">Go to Invoice</button>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
