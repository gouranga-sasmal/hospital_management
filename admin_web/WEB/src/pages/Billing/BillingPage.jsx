import { useState, useMemo } from 'react';
import { useData } from '../../hooks/useData';
import { getInvoices } from '../../api/dataProvider';
import './BillingPage.css';

export default function BillingPage() {
  const { data: invoices, loading } = useData(() => getInvoices());
  const [tab, setTab] = useState('All');
  const [selectedId, setSelectedId] = useState(null);

  const filtered = useMemo(() => {
    if (!invoices) return [];
    if (tab === 'All') return invoices;
    return invoices.filter((inv) => inv.status === tab);
  }, [invoices, tab]);

  const selected = useMemo(() => {
    if (!selectedId || !invoices) return null;
    return invoices.find((inv) => inv.id === selectedId) || null;
  }, [invoices, selectedId]);

  const statusTone = { Pending: 'warning', Overdue: 'danger', Paid: 'success' };

  return (
    <div className="billing-page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Billing & Invoices</h2>
          <p className="page-subtitle">Manage patient payments and pending invoices</p>
        </div>
        <button type="button" className="btn btn-primary">+ New Invoice</button>
      </div>

      <div className="billing-layout">
        {/* Transactions List */}
        <section className="card billing-list">
          <div className="card-header">
            <h3>Recent Transactions</h3>
            <div className="tab-group">
              {['All', 'Pending', 'Overdue'].map((t) => (
                <button key={t} type="button" className={`tab ${tab === t ? 'tab--active' : ''}`} onClick={() => { setTab(t); setSelectedId(null); }}>{t}</button>
              ))}
            </div>
          </div>

          {loading ? <p className="placeholder-text">Loading invoices…</p> : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Invoice ID</th>
                  <th>Patient</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan="4" className="placeholder-text">No invoices found</td></tr>
                ) : filtered.map((inv) => (
                  <tr key={inv.id} className={`invoice-row ${selectedId === inv.id ? 'invoice-row--selected' : ''}`} onClick={() => setSelectedId(inv.id)}>
                    <td className="cell-primary">#{inv.id}</td>
                    <td>
                      <div className="doctor-cell">
                        <div className="avatar-sm avatar-sm--color">{inv.patientName.split(' ').map(n => n[0]).join('')}</div>
                        <span>{inv.patientName}</span>
                      </div>
                    </td>
                    <td className="cell-primary">₹{inv.amount.toLocaleString('en-IN')}</td>
                    <td><span className={`status-badge status-badge--${statusTone[inv.status]}`}>{inv.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        {/* Invoice Detail Panel */}
        <aside className={`card billing-detail ${selected ? 'billing-detail--active' : ''}`}>
          {!selected ? (
            <p className="placeholder-text">Select an invoice to view details</p>
          ) : (
            <div className="invoice-detail">
              <div className="invoice-detail-header">
                <h3>#{selected.id}</h3>
                <span className={`status-badge status-badge--${statusTone[selected.status]}`}>{selected.status}</span>
              </div>
              <p className="invoice-date">Issued on {new Date(selected.issuedDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>

              <div className="invoice-patient">
                <div className="avatar-md">{selected.patientName.split(' ').map(n => n[0]).join('')}</div>
                <div>
                  <div className="cell-primary">{selected.patientName}</div>
                  <div className="cell-secondary">ID: {selected.patientId}</div>
                </div>
              </div>

              <h4>Bill Details</h4>
              <ul className="invoice-items">
                {selected.items.map((item, i) => (
                  <li key={i} className="invoice-item">
                    <div>
                      <div className="cell-primary">{item.description}</div>
                      <div className="cell-secondary">{item.detail}</div>
                    </div>
                    <span className="invoice-item-amount">₹{item.amount.toLocaleString('en-IN')}</span>
                  </li>
                ))}
              </ul>

              <div className="invoice-total">
                <span>Total Amount Due</span>
                <span className="invoice-total-value">₹{selected.amount.toLocaleString('en-IN')}</span>
              </div>

              <h4>Payment Method</h4>
              <div className="payment-methods">
                {['Cash', 'Card', 'UPI'].map((m) => (
                  <button key={m} type="button" className="payment-method-btn">{m}</button>
                ))}
              </div>

              <button type="button" className="btn btn-primary btn--full">✓ Mark as Paid & Print Receipt</button>
              <div className="invoice-secondary-actions">
                <button type="button" className="btn btn-outline">📧 Email Invoice</button>
                <button type="button" className="btn btn-outline">⬇ Download PDF</button>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
