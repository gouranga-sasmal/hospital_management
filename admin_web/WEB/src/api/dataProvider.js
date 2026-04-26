/**
 * Data provider abstraction.
 *
 * Currently reads from local JSON files.
 * When you add Firebase, replace the implementations in this file
 * (or swap the whole provider) — every page imports from here,
 * so a single change here switches the entire app's data source.
 *
 * Every function returns a Promise so the call-sites already work
 * with async patterns (useEffect / React Query / etc.).
 */

// ── JSON imports (tree-shaken in prod; swap these for Firebase calls later) ───
import dashboardData from '../data/dashboard.json';
import doctorsData from '../data/doctors.json';
import patientsData from '../data/patients.json';
import appointmentsData from '../data/appointments.json';
import queueData from '../data/queue.json';
import billingData from '../data/billing.json';
import endOfDayData from '../data/endOfDay.json';

// Small helper to simulate async (drop when using real backend)
const resolve = (data) => Promise.resolve(structuredClone(data));

// ─── Dashboard ───────────────────────────────────────────────────────────────
export function getDashboard() {
  return resolve(dashboardData);
}

// ─── Doctors ─────────────────────────────────────────────────────────────────
export function getDoctors() {
  return resolve(doctorsData.doctors);
}

export function getDoctorById(id) {
  const doc = doctorsData.doctors.find((d) => d.id === id);
  return doc ? resolve(doc) : Promise.reject(new Error('Doctor not found'));
}

export function getSpecialties() {
  return resolve(doctorsData.specialties);
}

export function getBranches() {
  return resolve(doctorsData.branches);
}

/** Placeholder — will POST to Firebase later */
export function createDoctor(payload) {
  // For now, just echo back with a generated id
  const newDoc = { id: `doc-${Date.now()}`, ...payload };
  doctorsData.doctors.push(newDoc);
  return resolve(newDoc);
}

/** Placeholder — will PATCH in Firebase later */
export function updateDoctor(id, payload) {
  const idx = doctorsData.doctors.findIndex((d) => d.id === id);
  if (idx === -1) return Promise.reject(new Error('Doctor not found'));
  doctorsData.doctors[idx] = { ...doctorsData.doctors[idx], ...payload };
  return resolve(doctorsData.doctors[idx]);
}

// ─── Patients ────────────────────────────────────────────────────────────────
export function getPatients() {
  return resolve(patientsData.patients);
}

export function getPatientById(id) {
  const pat = patientsData.patients.find((p) => p.id === id);
  return pat ? resolve(pat) : Promise.reject(new Error('Patient not found'));
}

// ─── Appointments ────────────────────────────────────────────────────────────
export function getAppointments(filters = {}) {
  let list = appointmentsData.appointments;
  if (filters.date) list = list.filter((a) => a.date === filters.date);
  if (filters.doctorId) list = list.filter((a) => a.doctorId === filters.doctorId);
  if (filters.status) list = list.filter((a) => a.status === filters.status);
  return resolve(list);
}

export function getAppointmentById(id) {
  const apt = appointmentsData.appointments.find((a) => a.id === id);
  return apt ? resolve(apt) : Promise.reject(new Error('Appointment not found'));
}

// ─── Queue ───────────────────────────────────────────────────────────────────
export function getQueue(filters = {}) {
  let list = queueData.queue;
  if (filters.stage) list = list.filter((q) => q.stage === filters.stage);
  return resolve(list);
}

// ─── Billing ─────────────────────────────────────────────────────────────────
export function getInvoices(filters = {}) {
  let list = billingData.invoices;
  if (filters.status) list = list.filter((inv) => inv.status === filters.status);
  return resolve(list);
}

export function getInvoiceById(id) {
  const inv = billingData.invoices.find((i) => i.id === id);
  return inv ? resolve(inv) : Promise.reject(new Error('Invoice not found'));
}

// ─── End of Day ──────────────────────────────────────────────────────────────
export function getEndOfDaySummary() {
  return resolve(endOfDayData);
}
