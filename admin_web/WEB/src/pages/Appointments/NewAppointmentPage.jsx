import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../hooks/useData';
import { getDoctors, getPatients, getBranches } from '../../api/dataProvider';
import './NewAppointmentPage.css';

// Static availability overlay - replace with live API data when available
const DOCTOR_META = {
  'doc-001': { available: true, nextMins: 15 },
  'doc-002': { available: false, availableFrom: '4:00 PM' },
  'doc-003': { available: true, nextMins: 30 },
  'doc-004': { available: true, nextMins: 20 },
  'doc-005': { available: false, availableFrom: '5:30 PM' },
};

const ADMIN_TAX_PCT = 0.05;
const RELATION_OPTIONS = [
  'Self',
  'Spouse',
  'Father',
  'Mother',
  'Son',
  'Daughter',
  'Brother',
  'Sister',
  'Grandfather',
  'Grandmother',
  'Uncle',
  'Aunt',
  'Other',
];
const GENDER_OPTIONS = ['Male', 'Female', 'Other'];
const PROFILE_COLORS = ['#0f6e56', '#185fa5', '#854f0b', '#534ab7', '#993556', '#3b6d11'];

function normalizePhone(value) {
  return (value || '').replace(/\D/g, '');
}

function isSupportedGender(gender) {
  return GENDER_OPTIONS.includes(gender);
}

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function BackIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M19 12H5M12 5l-7 7 7 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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

function WarningIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="m10.29 3.86-8.38 14.5A2 2 0 0 0 3.63 21H20.4a2 2 0 0 0 1.72-3L13.72 3.53a2 2 0 0 0-3.43.33z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M12 9v4M12 17h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function NewAppointmentPage() {
  const navigate = useNavigate();

  const [apptType] = useState('walkin');
  const [phone, setPhone] = useState('');
  const [patientName, setPatientName] = useState('');
  const [patientAge, setPatientAge] = useState('');
  const [patientRelation, setPatientRelation] = useState('Self');
  const [patientGender, setPatientGender] = useState('Male');
  const [searchDone, setSearchDone] = useState(false);
  const [matchedProfiles, setMatchedProfiles] = useState([]);
  const [selectedProfileId, setSelectedProfileId] = useState(null);
  const [showNewProfileForm, setShowNewProfileForm] = useState(false);

  const [newProfileName, setNewProfileName] = useState('');
  const [newProfileAge, setNewProfileAge] = useState('');
  const [newProfileRelation, setNewProfileRelation] = useState('');
  const [newProfileGender, setNewProfileGender] = useState('Male');

  const [selectedDoctorId, setSelectedDoctorId] = useState(null);
  const [selectedBranch, setSelectedBranch] = useState('');
  const [notes, setNotes] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const { data: doctors } = useData(() => getDoctors(), []);
  const { data: allPatients } = useData(() => getPatients(), []);
  const { data: branches } = useData(() => getBranches(), []);

  const selectedDoctor = useMemo(
    () => (doctors || []).find((doctor) => doctor.id === selectedDoctorId) ?? null,
    [doctors, selectedDoctorId],
  );

  const filteredDoctors = useMemo(
    () =>
      selectedBranch
        ? (doctors || []).filter((doctor) => doctor.branch === selectedBranch)
        : doctors || [],
    [doctors, selectedBranch],
  );

  const phoneDigits = normalizePhone(phone);
  const isValidPhone = phoneDigits.length === 10;
  const isKnownAccount = searchDone && matchedProfiles.length > 0;
  const isNewAccount = searchDone && matchedProfiles.length === 0 && isValidPhone;
  const showPatientFields = !showNewProfileForm && (isNewAccount || selectedProfileId !== null);

  const queueToken = selectedDoctor ? (selectedDoctor.patients?.current ?? 0) + 1 : null;
  const consultFee = selectedDoctor ? selectedDoctor.consultationFee : 0;
  const adminTax = parseFloat((consultFee * ADMIN_TAX_PCT).toFixed(2));
  const totalPayable = consultFee + adminTax;

  const notesStep = 3;

  function resetPatientFormFields() {
    setPatientName('');
    setPatientAge('');
    setPatientRelation('Self');
    setPatientGender('Male');
  }

  function selectExistingProfile(profileId, profiles = matchedProfiles) {
    const profile = (profiles || []).find((item) => item.id === profileId);
    if (!profile) {
      return;
    }

    setSelectedProfileId(profile.id);
    setPatientName(profile.name || '');
    setPatientAge(profile.age ? String(profile.age) : '');
    setPatientRelation(profile.relation || 'Self');
    setPatientGender(isSupportedGender(profile.gender) ? profile.gender : 'Male');
    setShowNewProfileForm(false);
  }

  function handlePhoneChange(value) {
    setPhone(value);
    setSearchDone(false);
    setMatchedProfiles([]);
    setSelectedProfileId(null);
    setShowNewProfileForm(false);
    resetPatientFormFields();
  }

  function handleSearch() {
    setSearchDone(true);
    setShowNewProfileForm(false);

    if (!isValidPhone) {
      setMatchedProfiles([]);
      setSelectedProfileId(null);
      resetPatientFormFields();
      return;
    }

    const profiles = (allPatients || []).filter((patient) => {
      const patientDigits = normalizePhone(patient.phone).slice(-10);
      return patientDigits === phoneDigits;
    });

    setMatchedProfiles(profiles);

    if (profiles.length === 1) {
      selectExistingProfile(profiles[0].id, profiles);
      return;
    }

    setSelectedProfileId(null);
    resetPatientFormFields();
  }

  function handleOpenNewProfileForm() {
    setShowNewProfileForm(true);
    setSelectedProfileId(null);
    setNewProfileName('');
    setNewProfileAge('');
    setNewProfileRelation('');
    setNewProfileGender('Male');
    resetPatientFormFields();
  }

  function handleSaveNewProfile() {
    const trimmedName = newProfileName.trim();
    if (!trimmedName) {
      return;
    }

    const profile = {
      id: `NEW-${Date.now()}`,
      name: trimmedName,
      age: newProfileAge ? Number(newProfileAge) : null,
      relation: newProfileRelation || 'Self',
      gender: newProfileGender,
      phone,
    };

    const nextProfiles = [...matchedProfiles, profile];
    setMatchedProfiles(nextProfiles);
    selectExistingProfile(profile.id, nextProfiles);
    setShowNewProfileForm(false);
  }

  function handleCreate() {
    setIsCreateModalOpen(true);
  }

  function handleConfirmCreate() {
    navigate('/appointments');
  }

  return (
    <div className="nap-page">
      <div className="nap-page-head">
        <div className="nap-head-left">
          <button
            type="button"
            className="nap-back-btn"
            onClick={() => navigate('/appointments')}
            aria-label="Back to appointments"
          >
            <BackIcon />
          </button>
          <div>
            <h2 className="nap-title">New Appointment</h2>
            <p className="nap-subtitle">Create and manage patient visits</p>
          </div>
        </div>
      </div>

      <div className="nap-layout">
        <div className="nap-form-col">
          <section className="nap-section">
            <h3 className="nap-section-title">
              <span className="nap-step">1</span>
              Patient Details
            </h3>

            <div className="nap-patient-grid">
              <div className="nap-patient-top-row nap-patient-top-row--multi-profile">
                <div className="nap-input-group nap-input-group--phone">
                  <label className="nap-field-label" htmlFor="nap-phone-input">
                    Mobile Number
                  </label>
                  <div className="nap-phone-row">
                    <input
                      id="nap-phone-input"
                      type="tel"
                      className="nap-phone-input"
                      value={phone}
                      onChange={(e) => handlePhoneChange(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                      placeholder="Enter 10-digit mobile"
                      maxLength={15}
                    />
                    <button
                      type="button"
                      className="nap-search-btn"
                      onClick={handleSearch}
                      aria-label="Search patient by phone"
                    >
                      <SearchIcon />
                    </button>
                  </div>
                </div>

                <div className="nap-input-group">
                  <label className="nap-field-label" htmlFor="nap-age-input">
                    Age
                  </label>
                  <input
                    id="nap-age-input"
                    type="number"
                    min="0"
                    className="nap-form-input"
                    value={patientAge}
                    onChange={(e) => setPatientAge(e.target.value)}
                    placeholder="Years"
                    disabled={!showPatientFields}
                  />
                </div>
              </div>

              {searchDone && isKnownAccount && (
                <div className="nap-account-banner nap-account-banner--found">
                  <div className="nap-account-dot" />
                  <div>
                    <div className="nap-account-title">Account found</div>
                    <div className="nap-account-sub">
                      {matchedProfiles.length} profile{matchedProfiles.length > 1 ? 's' : ''} linked to this number
                    </div>
                  </div>
                </div>
              )}

              {searchDone && isNewAccount && (
                <div className="nap-account-banner nap-account-banner--new">
                  <span className="nap-warning-icon">
                    <WarningIcon />
                  </span>
                  <div>
                    <div className="nap-account-title">New number - no account found</div>
                    <div className="nap-account-sub">Fill in patient details to create a new profile.</div>
                  </div>
                </div>
              )}

              {searchDone && isKnownAccount && (
                <div className="nap-profile-selector">
                  <p className="nap-profile-selector-label">Select a profile under this number</p>
                  <div className="nap-profile-row">
                    {matchedProfiles.map((profile, index) => (
                      <button
                        key={profile.id}
                        type="button"
                        className={`nap-profile-chip ${selectedProfileId === profile.id ? 'nap-profile-chip--active' : ''}`}
                        onClick={() => selectExistingProfile(profile.id)}
                      >
                        <span
                          className="nap-profile-chip-avatar"
                          style={{ backgroundColor: PROFILE_COLORS[index % PROFILE_COLORS.length] }}
                        >
                          {getInitials(profile.name || '') || 'NA'}
                        </span>
                        <span className="nap-profile-chip-content">
                          <span className="nap-profile-chip-name">{profile.name || 'Unnamed'}</span>
                          <span className="nap-profile-chip-rel">{profile.relation || 'Self'}</span>
                        </span>
                      </button>
                    ))}
                    <button type="button" className="nap-profile-add-btn" onClick={handleOpenNewProfileForm}>
                      + Add profile
                    </button>
                  </div>
                </div>
              )}

              {showNewProfileForm && (
                <div className="nap-profile-form">
                  <div className="nap-profile-form-head">
                    <h4 className="nap-profile-form-title">Add new profile</h4>
                    <button
                      type="button"
                      className="nap-profile-form-close"
                      onClick={() => setShowNewProfileForm(false)}
                      aria-label="Close new profile form"
                    >
                      x
                    </button>
                  </div>

                  <div className="nap-patient-meta-row nap-patient-meta-row--new-profile">
                    <div className="nap-input-group">
                      <label className="nap-field-label" htmlFor="nap-new-name-input">
                        Full Name
                      </label>
                      <input
                        id="nap-new-name-input"
                        type="text"
                        className="nap-form-input"
                        value={newProfileName}
                        onChange={(e) => setNewProfileName(e.target.value)}
                        placeholder="Patient full name"
                      />
                    </div>

                    <div className="nap-input-group">
                      <label className="nap-field-label" htmlFor="nap-new-age-input">
                        Age
                      </label>
                      <input
                        id="nap-new-age-input"
                        type="number"
                        min="0"
                        className="nap-form-input"
                        value={newProfileAge}
                        onChange={(e) => setNewProfileAge(e.target.value)}
                        placeholder="Years"
                      />
                    </div>

                    <div className="nap-input-group">
                      <label className="nap-field-label" htmlFor="nap-new-relation-select">
                        Relation
                      </label>
                      <div className="nap-select-wrap">
                        <select
                          id="nap-new-relation-select"
                          className="nap-select nap-form-input"
                          value={newProfileRelation}
                          onChange={(e) => setNewProfileRelation(e.target.value)}
                        >
                          <option value="">Select relation</option>
                          {RELATION_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="nap-input-group nap-input-group--gender-inline">
                    <label className="nap-field-label" htmlFor="nap-new-gender-switch">
                      Gender
                    </label>
                    <div id="nap-new-gender-switch" className="nap-gender-switch" role="group" aria-label="New profile gender">
                      {GENDER_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          className={`nap-gender-btn ${newProfileGender === option ? 'nap-gender-btn--active' : ''}`}
                          onClick={() => setNewProfileGender(option)}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="nap-profile-save-btn"
                    onClick={handleSaveNewProfile}
                    disabled={!newProfileName.trim()}
                  >
                    Save &amp; Select This Profile
                  </button>
                </div>
              )}

              {showPatientFields && (
                <div className="nap-patient-meta-row">
                  <div className="nap-input-group">
                    <label className="nap-field-label" htmlFor="nap-name-input">
                      Patient Name
                    </label>
                    <input
                      id="nap-name-input"
                      type="text"
                      className="nap-form-input"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Full name"
                    />
                  </div>

                  <div className="nap-input-group">
                    <label className="nap-field-label" htmlFor="nap-relation-select">
                      Relation
                    </label>
                    <div className="nap-select-wrap">
                      <select
                        id="nap-relation-select"
                        className="nap-select nap-form-input"
                        value={patientRelation}
                        onChange={(e) => setPatientRelation(e.target.value)}
                      >
                        <option value="">Select relation</option>
                        {RELATION_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="nap-input-group nap-input-group--gender">
                    <label className="nap-field-label" htmlFor="nap-gender-switch">
                      Gender
                    </label>
                    <div id="nap-gender-switch" className="nap-gender-switch" role="group" aria-label="Gender">
                      {GENDER_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          className={`nap-gender-btn ${patientGender === option ? 'nap-gender-btn--active' : ''}`}
                          onClick={() => setPatientGender(option)}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {searchDone && !isValidPhone && phone.trim() && (
              <div className="nap-not-found">Enter a valid 10-digit mobile number to search.</div>
            )}
          </section>

          <section className="nap-section">
            <h3 className="nap-section-title">
              <span className="nap-step">2</span>
              Doctor &amp; Branch
            </h3>

            <div className="nap-field-group">
              <label className="nap-field-label" htmlFor="nap-branch-select">
                Branch
              </label>
              <div className="nap-select-wrap">
                <select
                  id="nap-branch-select"
                  className="nap-select"
                  value={selectedBranch}
                  onChange={(e) => {
                    setSelectedBranch(e.target.value);
                    setSelectedDoctorId(null);
                  }}
                >
                  <option value="">All Branches</option>
                  {(branches || []).map((branch) => (
                    <option key={branch} value={branch}>
                      {branch}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="nap-warning-banner">
              <span className="nap-warning-icon">
                <WarningIcon />
              </span>
              Admin override: You can book appointments even for physicians with 'Booking Paused' status.
            </div>

            <div className="nap-doctor-list">
              {filteredDoctors.length === 0 ? (
                <p className="nap-no-doctors">No doctors found for the selected branch.</p>
              ) : (
                filteredDoctors.map((doctor) => {
                  const meta = DOCTOR_META[doctor.id] ?? { available: true, nextMins: 20 };
                  const isSelected = selectedDoctorId === doctor.id;

                  return (
                    <button
                      key={doctor.id}
                      type="button"
                      className={[
                        'nap-doctor-card',
                        isSelected ? 'nap-doctor-card--selected' : '',
                        !meta.available ? 'nap-doctor-card--paused' : '',
                      ]
                        .join(' ')
                        .trim()}
                      onClick={() => setSelectedDoctorId(isSelected ? null : doctor.id)}
                    >
                      <div className="nap-doc-avatar">{getInitials(doctor.name)}</div>
                      <div className="nap-doc-info">
                        <span className="nap-doc-name">{doctor.name}</span>
                        <span className="nap-doc-meta">
                          {doctor.specialty} • {doctor.branch}
                        </span>
                      </div>
                      <div className="nap-doc-availability">
                        {meta.available ? (
                          <>
                            <span className="nap-avail-badge nap-avail-badge--available">AVAILABLE</span>
                            <span className="nap-avail-sub">Next: {meta.nextMins} mins</span>
                          </>
                        ) : (
                          <>
                            <span className="nap-avail-badge nap-avail-badge--paused">BOOKING PAUSED</span>
                            <span className="nap-avail-sub">Available from {meta.availableFrom}</span>
                          </>
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </section>

          <section className="nap-section">
            <h3 className="nap-section-title">
              <span className="nap-step">{notesStep}</span>
              Consultation Notes
            </h3>
            <textarea
              className="nap-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add symptoms, primary complaints or special requests..."
              rows={5}
            />
          </section>
        </div>

        <aside className="nap-sidebar">
          <div className="nap-summary-card">
            <div className="nap-summary-head">
              <span className="nap-summary-title">Appointment Summary</span>
              <span className="nap-summary-sub">Review selected profile and booking details</span>
            </div>

            <div className="nap-summary-serial">
              <div className="nap-summary-serial-circle">{queueToken !== null ? `#${queueToken}` : '—'}</div>
              <span className="nap-summary-serial-label">Queue serial number</span>
            </div>

            <div className="nap-summary-rows">
              <div className="nap-summary-row">
                <span className="nap-summary-key">Type</span>
                <span className="nap-summary-val">{apptType === 'walkin' ? 'Walk-In' : 'Scheduled'}</span>
              </div>
              <div className="nap-summary-row">
                <span className="nap-summary-key">Patient</span>
                <span className="nap-summary-val">{patientName.trim() || '—'}</span>
              </div>
              <div className="nap-summary-row">
                <span className="nap-summary-key">Relation</span>
                <span className="nap-summary-val">{patientRelation || '—'}</span>
              </div>
              <div className="nap-summary-row">
                <span className="nap-summary-key">Gender</span>
                <span className="nap-summary-val">{patientGender || '—'}</span>
              </div>
              <div className="nap-summary-row">
                <span className="nap-summary-key">Mobile</span>
                <span className="nap-summary-val">{isValidPhone ? phone : '—'}</span>
              </div>
              <div className="nap-summary-row">
                <span className="nap-summary-key">Age</span>
                <span className="nap-summary-val">{patientAge ? `${patientAge} yrs` : '—'}</span>
              </div>
              <div className="nap-summary-row">
                <span className="nap-summary-key">Doctor</span>
                <span className="nap-summary-val">{selectedDoctor ? selectedDoctor.name : '—'}</span>
              </div>
              <div className="nap-summary-row">
                <span className="nap-summary-key">Branch</span>
                <span className="nap-summary-val">{selectedDoctor ? selectedDoctor.branch : selectedBranch || '—'}</span>
              </div>
              <div className="nap-summary-row">
                <span className="nap-summary-key">Date</span>
                <span className="nap-summary-val">Today</span>
              </div>
              <div className="nap-summary-row">
                <span className="nap-summary-key">Slot</span>
                <span className="nap-summary-val">Auto (walk-in)</span>
              </div>
              <div className="nap-summary-row">
                <span className="nap-summary-key">Total Payable</span>
                <span className="nap-summary-val">₹{totalPayable.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="nap-create-btn"
            onClick={handleCreate}
            disabled={
              !selectedDoctor ||
              !isValidPhone ||
              !patientName.trim() ||
              !patientAge ||
              !patientRelation ||
              !patientGender
            }
          >
            Create Appointment
          </button>
          <button type="button" className="nap-draft-btn" onClick={() => navigate('/appointments')}>
            Save as Draft
          </button>
        </aside>
      </div>

      {isCreateModalOpen && (
        <div className="nap-modal-overlay" role="presentation" onClick={() => setIsCreateModalOpen(false)}>
          <div
            className="nap-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="nap-create-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="nap-create-modal-title" className="nap-modal-title">
              Confirm Appointment
            </h3>
            <p className="nap-modal-subtitle">Please verify details before creating this appointment.</p>

            <div className="nap-modal-details">
              <div className="nap-modal-row">
                <span>Patient</span>
                <strong>{patientName.trim() || '—'}</strong>
              </div>
              <div className="nap-modal-row">
                <span>Doctor</span>
                <strong>{selectedDoctor ? selectedDoctor.name : '—'}</strong>
              </div>
              <div className="nap-modal-row">
                <span>Branch</span>
                <strong>{selectedDoctor ? selectedDoctor.branch : selectedBranch || '—'}</strong>
              </div>
              <div className="nap-modal-row">
                <span>Type</span>
                <strong>{apptType === 'walkin' ? 'Walk-In' : 'Scheduled'}</strong>
              </div>
              <div className="nap-modal-row">
                <span>Relation</span>
                <strong>{patientRelation || '—'}</strong>
              </div>
              <div className="nap-modal-row">
                <span>Gender</span>
                <strong>{patientGender || '—'}</strong>
              </div>
              <div className="nap-modal-row">
                <span>Mobile</span>
                <strong>{isValidPhone ? phone : '—'}</strong>
              </div>
              <div className="nap-modal-row">
                <span>Total Payable</span>
                <strong>₹{totalPayable.toFixed(2)}</strong>
              </div>
            </div>

            <div className="nap-modal-actions">
              <button
                type="button"
                className="nap-modal-btn nap-modal-btn--secondary"
                onClick={() => setIsCreateModalOpen(false)}
              >
                Cancel
              </button>
              <button type="button" className="nap-modal-btn nap-modal-btn--primary" onClick={handleConfirmCreate}>
                Confirm &amp; Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
