import { useData } from '../../hooks/useData';
import { getEndOfDaySummary } from '../../api/dataProvider';
import './EndOfDayPage.css';

export default function EndOfDayPage() {
  const { data, loading } = useData(() => getEndOfDaySummary());

  if (loading) return <div className="placeholder-text">Loading summary…</div>;

  const { summary, pendingItems, register } = data;

  return (
    <div className="eod-page">
      <div className="eod-card card">
        <span className="eod-label">📋 CLOSEOUT PROCEDURE</span>
        <h2 className="eod-title">End of Day Close – {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</h2>
        <p className="eod-subtitle">Verify daily transactions and reconcile register balances before generating the final report.</p>

        {/* Summary KPIs */}
        <div className="eod-kpi-grid">
          <div className="eod-kpi">
            <span className="eod-kpi-label">Total Appointments</span>
            <span className="eod-kpi-value">{summary.totalAppointments}</span>
            <span className="eod-kpi-trend">{summary.appointmentsTrend}</span>
          </div>
          <div className="eod-kpi">
            <span className="eod-kpi-label">Cash Collected</span>
            <span className="eod-kpi-value eod-kpi-value--success">₹{summary.cashCollected.toLocaleString('en-IN')}</span>
            <span className="eod-kpi-sub">Physical currency in drawer</span>
          </div>
          <div className="eod-kpi">
            <span className="eod-kpi-label">Card/UPI Collected</span>
            <span className="eod-kpi-value">₹{summary.cardUpiCollected.toLocaleString('en-IN')}</span>
            <span className="eod-kpi-sub">Digital payments settled</span>
          </div>
          <div className="eod-kpi eod-kpi--warning">
            <span className="eod-kpi-label">Pending Billings</span>
            <span className="eod-kpi-value eod-kpi-value--warning">{summary.pendingBillings}</span>
            <span className="eod-kpi-sub">Action required</span>
          </div>
        </div>

        {/* Pending alert */}
        {pendingItems.count > 0 && (
          <div className="eod-alert">
            <strong>⚠️ Pending Items Detected</strong>
            <p>{pendingItems.message}</p>
            <a href="/billing" className="eod-alert-link">Review outstanding bills →</a>
          </div>
        )}

        {/* Clerk info */}
        <div className="eod-meta">
          <div className="eod-meta-row"><span>Closing Clerk</span><span>{register.closingClerk}</span></div>
          <div className="eod-meta-row"><span>System Time</span><span>{register.systemTime}</span></div>
          <div className="eod-meta-row"><span>Register ID</span><span>{register.registerId}</span></div>
        </div>

        {/* Actions */}
        <div className="eod-actions">
          <button type="button" className="btn btn-secondary">← Cancel / Go Back</button>
          <button type="button" className="btn btn-danger" disabled={pendingItems.count > 0}>🔒 Close Register & Generate Report</button>
        </div>

        <p className="eod-footnote">
          Note: This action will lock all transactions for today. No further edits can be made once the daily report has been generated. Ensure all cash counts are verified.
        </p>
      </div>
    </div>
  );
}
