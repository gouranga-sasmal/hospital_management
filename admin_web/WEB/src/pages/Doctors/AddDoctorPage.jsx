import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useData } from '../../hooks/useData';
import { getSpecialties, getBranches, createDoctor, getDoctorById, updateDoctor } from '../../api/dataProvider';
import './AddDoctorPage.css';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const DAY_S = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DAY_FULL = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday' };
const MONTHS_ARR = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MONTHS_S = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const initialDayState = {
  Monday: { on: true, start: '09:00', end: '17:00' },
  Tuesday: { on: false, start: '09:00', end: '17:00' },
  Wednesday: { on: true, start: '09:00', end: '17:00' },
  Thursday: { on: false, start: '09:00', end: '17:00' },
  Friday: { on: true, start: '09:00', end: '17:00' },
  Saturday: { on: true, start: '09:00', end: '13:00' },
  Sunday: { on: false, start: '09:00', end: '17:00' },
};

// ── Tag Input Component ──────────────────────────────────────────
function TagInput({ tags, onChange, placeholder }) {
  const [input, setInput] = useState('');
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const val = input.trim().replace(',', '');
      if (val && !tags.includes(val)) onChange([...tags, val]);
      setInput('');
    }
  };
  const remove = (t) => onChange(tags.filter(x => x !== t));
  return (
    <div className="adp-tag-wrap" onClick={(e) => e.currentTarget.querySelector('input')?.focus()}>
      {tags.map(t => (
        <span key={t} className="adp-tag">
          {t}
          <button type="button" className="adp-tag-rm" onClick={() => remove(t)}>×</button>
        </span>
      ))}
      <input
        className="adp-tag-inp"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
      />
    </div>
  );
}

// ── Mini Calendar Component ──────────────────────────────────────
function MiniCalendar({ selectedDates, onToggle }) {
  const today = new Date();
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());

  const changeMonth = (dir) => {
    let m = calMonth + dir, y = calYear;
    if (m > 11) { m = 0; y++; }
    if (m < 0) { m = 11; y--; }
    setCalMonth(m); setCalYear(y);
  };

  const first = new Date(calYear, calMonth, 1).getDay();
  const dim = new Date(calYear, calMonth + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < first; i++) cells.push(<div key={`e${i}`} className="adp-cal-cell adp-cal-other" />);
  for (let d = 1; d <= dim; d++) {
    const ds = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const isSel = selectedDates.includes(ds);
    const isToday = d === today.getDate() && calMonth === today.getMonth() && calYear === today.getFullYear();
    cells.push(
      <div key={ds}
        className={`adp-cal-cell${isSel ? ' adp-cal-sel' : isToday ? ' adp-cal-today' : ''}`}
        onClick={() => onToggle(ds)}
      >{d}</div>
    );
  }

  return (
    <div className="adp-cal-wrap">
      <div className="adp-cal-nav">
        <button type="button" className="adp-cal-nav-btn" onClick={() => changeMonth(-1)}>‹</button>
        <span className="adp-cal-month-lbl">{MONTHS_ARR[calMonth]} {calYear}</span>
        <button type="button" className="adp-cal-nav-btn" onClick={() => changeMonth(1)}>›</button>
      </div>
      <div className="adp-cal-grid">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <div key={i} className="adp-cal-dhdr">{d}</div>)}
        {cells}
      </div>
    </div>
  );
}

// ── Main Component ───────────────────────────────────────────────
export default function AddDoctorPage() {
  const navigate = useNavigate();
  const { id } = useParams();       // present only on /doctors/edit/:id
  const isEdit = Boolean(id);
  const { data: specialties } = useData(() => getSpecialties());
  const { data: branches } = useData(() => getBranches());

  // Basic info
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [gender, setGender] = useState('Male');
  const [dob, setDob] = useState('');
  const [experience, setExperience] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  // Credentials
  const [specialty, setSpecialty] = useState('');
  const [regNumber, setRegNumber] = useState('');
  const [qualifications, setQualifications] = useState(['MBBS']);
  const [languages, setLanguages] = useState(['English']);
  const [bio, setBio] = useState('');

  // Schedule
  const [schedMode, setSchedMode] = useState('weekly');
  const [dayState, setDayState] = useState(initialDayState);
  const [selectedDates, setSelectedDates] = useState([]);
  const [monthlyStart, setMonthlyStart] = useState('09:00');
  const [monthlyEnd, setMonthlyEnd] = useState('17:00');
  const [selectedDayTimes, setSelectedDayTimes] = useState([])

  // Branch & Fee
  const branchNames = ['Apollo Haldia', 'Apollo Kolkata', 'Apollo Durgapur'];
  const [assignedBranches, setAssignedBranches] = useState([0]);
  const [consultationFee, setConsultationFee] = useState('');
  const [appointmentMode, setAppointmentMode] = useState('In-person only');
  const [maxPerDay, setMaxPerDay] = useState('');

  // Publishing
  const [publishStatus, setPublishStatus] = useState('pub'); // pub | drf

  // Photo
  const [photoSet, setPhotoSet] = useState(false);

  // ── Pre-populate form when editing ──────────────────────────────
  useEffect(() => {
    if (!isEdit) return;
    getDoctorById(id).then((doc) => {
      // Split "Dr. Sneha Sharma" → "Sneha" + "Sharma"
      const nameParts = (doc.name || '').replace(/^Dr\.?\s*/i, '').split(' ');
      setFirstName(nameParts[0] || '');
      setLastName(nameParts.slice(1).join(' '));
      setGender(doc.gender || 'Male');
      setDob(doc.dob || '');
      setExperience(String(doc.experience || ''));
      setPhone(doc.phone || '');
      setEmail(doc.email || '');
      setSpecialty(doc.specialty || '');
      setRegNumber(doc.regNumber || '');
      setQualifications(doc.qualifications?.length ? doc.qualifications : ['MBBS']);
      setLanguages(doc.languages?.length ? doc.languages : ['English']);
      setBio(doc.bio || '');
      setConsultationFee(String(doc.consultationFee || ''));
      setAppointmentMode(doc.appointmentMode || 'In-person only');
      setMaxPerDay(String(doc.maxPerDay || ''));
      setPublishStatus(doc.status === 'Draft' ? 'drf' : 'pub');

      // Branch name → index
      const branchIdx = branchNames.indexOf(doc.branch);
      setAssignedBranches(branchIdx >= 0 ? [branchIdx] : []);

      // Rebuild schedule
      if (doc.schedule) {
        const sched = doc.schedule;
        // Monthly mode: days are ISO date strings like "2025-03-14"
        if (
          sched.mode === 'monthly' ||
          (Array.isArray(sched.days) && sched.days.length > 0 &&
            typeof sched.days[0] === 'string' && sched.days[0].includes('-'))
        ) {
          setSchedMode('monthly');
          setSelectedDates(Array.isArray(sched.days) ? sched.days : []);
        } else {
          // Weekly mode: days is either string[] ("Mon") or object[] ({day, start, end})
          const dayList = Array.isArray(sched.days) ? sched.days : [];
          const activeFull = dayList.map((d) =>
            typeof d === 'string' ? (DAY_FULL[d] || d) : (DAY_FULL[d.day] || d.day)
          );

          setDayState((prev) => {
            const next = {};
            Object.keys(prev).forEach((fullDay) => {
              const objEntry = dayList.find((d) =>
                typeof d === 'object' && (DAY_FULL[d.day] || d.day) === fullDay
              );
              next[fullDay] = {
                on: activeFull.includes(fullDay),
                start: objEntry?.start
                  || (sched.startTime ? sched.startTime.replace(/\s*(AM|PM)/i, '') : '09:00'),
                end: objEntry?.end
                  || (sched.endTime ? sched.endTime.replace(/\s*(AM|PM)/i, '') : '17:00'),
              };
            });
            return next;
          });
        }
      }
    }).catch(console.error);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const toggleDay = (day) => {
    setDayState(prev => ({ ...prev, [day]: { ...prev[day], on: !prev[day].on } }));
  };

  const updDay = (day, field, val) => {
    setDayState(prev => ({ ...prev, [day]: { ...prev[day], [field]: val } }));
  };

  const toggleDate = (ds) => {
    setSelectedDates(prev => {
      const idx = prev.indexOf(ds);
      if (idx >= 0) return prev.filter(x => x !== ds);
      return [...prev, ds].sort();
    });
  };

  const removeDate = (ds) => setSelectedDates(prev => prev.filter(x => x !== ds));

  const toggleBranch = (idx) => {
    setAssignedBranches(prev =>
      prev.includes(idx) ? prev.filter(x => x !== idx) : [...prev, idx]
    );
  };

  // Checklist items
  const hasSched = schedMode === 'weekly'
    ? DAYS.some(d => dayState[d].on)
    : selectedDates.length > 0;

  const checks = [
    { label: 'Doctor name entered', done: firstName.length > 0 },
    { label: 'Specialty selected', done: specialty.length > 0 },
    { label: 'Phone number added', done: phone.length > 6 },
    { label: 'Schedule configured', done: hasSched },
    { label: 'Branch assigned', done: assignedBranches.length > 0 },
    { label: 'Consultation fee set', done: consultationFee.length > 0 },
  ];

  // Preview data
  const previewName = (firstName || lastName) ? `Dr. ${firstName} ${lastName}`.trim() : 'Doctor name';
  const previewInitials = ((firstName ? firstName[0] : '') + (lastName ? lastName[0] : '')).toUpperCase() || '?';
  const previewDays = schedMode === 'weekly'
    ? DAYS.filter(d => dayState[d].on).map(d => DAY_S[DAYS.indexOf(d)]).join(', ') || 'None set'
    : selectedDates.length ? `${selectedDates.length} specific dates` : 'None selected';
  const previewBranch = assignedBranches.map(i => branchNames[i]).join(', ') || 'None assigned';

  const handleSubmit = async (asDraft = false) => {
    const payload = {
      name: `${firstName} ${lastName}`.trim(),
      email, phone,
      experience: Number(experience),
      regNumber, specialty,
      branch: assignedBranches.map(i => branchNames[i]).join(', '),
      consultationFee: Number(consultationFee),
      bio,
      status: asDraft ? 'Draft' : 'Active',
      qualifications, languages, gender, dob,
      appointmentMode, maxPerDay: Number(maxPerDay) || null,
      patients: { current: 0, max: 15 },
      schedule: {
        mode: schedMode,
        days: schedMode === 'weekly'
          ? Object.entries(dayState).filter(([, v]) => v.on).map(([d, v]) => ({ day: d, start: v.start, end: v.end }))
          : selectedDates,
      },
    };
    if (isEdit) {
      await updateDoctor(id, payload);
    } else {
      await createDoctor(payload);
    }
    navigate('/doctors');
  };

  useEffect(() => {
    if (selectedDates.length > 0) {
      const newSelectedDates = selectedDates.map(date => {
        const existing = selectedDayTimes.find(d => d.date === date);
        if (existing) {
          return existing;
        }
        return { date, start: '09:00', end: '17:00' };
      });
      setSelectedDayTimes(newSelectedDates);
    }
  }, [selectedDates])

  const updateTime = (date, startTime, endTime) => {
    setSelectedDayTimes(prev =>
      prev.map(item =>
        item.date === date
          ? { ...item, start: startTime || item.start, end: endTime || item.end }
          : item
      )
    );
  };


  console.log("selectedDayTimes", selectedDayTimes);

  return (
    <div className="adp-page">
      {/* Page Header */}
      <div className="adp-page-hdr">
        <div>
          <div className="adp-page-title">{isEdit ? 'Edit doctor' : 'Add new doctor'}</div>
          <div className="adp-page-sub">
            {isEdit
              ? 'Update the doctor profile details and availability.'
              : 'Fill in all sections and configure the availability schedule before publishing'}
          </div>
        </div>
        <div className="adp-hdr-btns">
          <button type="button" className="adp-btn-draft" onClick={() => handleSubmit(true)}>
            {isEdit ? 'Save changes' : 'Save as draft'}
          </button>
          <button type="button" className="adp-btn-publish" onClick={() => handleSubmit(false)}>
            {isEdit ? 'Update doctor' : 'Publish doctor'}
          </button>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="adp-layout">
        {/* ── LEFT COLUMN ── */}
        <div className="adp-col-main">

          {/* SECTION 1: Basic Information */}
          <div className="adp-card">
            <div className="adp-sec-hdr">Basic information</div>
            <div className="adp-photo-row">
              <div
                className={`adp-photo-upload${photoSet ? ' has-photo' : ''}`}
                onClick={() => setPhotoSet(p => !p)}
              >
                <svg viewBox="0 0 24 24"><path d="M12 2a5 5 0 100 10A5 5 0 0012 2zm-7 18a7 7 0 0114 0H5z" /></svg>
                <span>{photoSet ? 'Photo set' : 'Upload photo'}</span>
              </div>
              <div className="adp-photo-fields">
                <div className="adp-g2">
                  <div className="adp-field">
                    <label>First name</label>
                    <input type="text" placeholder="e.g. Sneha" value={firstName} onChange={e => setFirstName(e.target.value)} />
                  </div>
                  <div className="adp-field">
                    <label>Last name</label>
                    <input type="text" placeholder="e.g. Sharma" value={lastName} onChange={e => setLastName(e.target.value)} />
                  </div>
                </div>
                <div className="adp-g3">
                  <div className="adp-field">
                    <label>Gender</label>
                    <div className="adp-gender-sw">
                      {['Male', 'Female', 'Other'].map(g => (
                        <button
                          key={g} type="button"
                          className={`adp-g-opt adp-g-opt--${g.toLowerCase()}${gender === g ? ' active' : ''}`}
                          onClick={() => setGender(g)}
                        >{g}</button>
                      ))}
                    </div>
                  </div>
                  <div className="adp-field">
                    <label>Date of birth</label>
                    <input type="date" value={dob} onChange={e => setDob(e.target.value)} />
                  </div>
                  <div className="adp-field">
                    <label>Experience (years)</label>
                    <input type="number" placeholder="e.g. 12" min="0" max="60" value={experience} onChange={e => setExperience(e.target.value)} />
                  </div>
                </div>
              </div>
            </div>
            <div className="adp-g2">
              <div className="adp-field">
                <label>Phone number</label>
                <input type="tel" placeholder="+91 XXXXX XXXXX" value={phone} onChange={e => setPhone(e.target.value)} />
              </div>
              <div className="adp-field">
                <label>Email address</label>
                <input type="email" placeholder="doctor@hospital.com" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
            </div>
          </div>

          {/* SECTION 2: Credentials & Specialty */}
          <div className="adp-card">
            <div className="adp-sec-hdr">Credentials &amp; specialty</div>
            <div className="adp-g2 adp-mb12">
              <div className="adp-field">
                <label>Specialty</label>
                <select value={specialty} onChange={e => setSpecialty(e.target.value)}>
                  <option value="">Select specialty</option>
                  {(specialties || ['Cardiology', 'Orthopedics', 'Dermatology', 'Pediatrics', 'General Medicine', 'Neurology', 'Gynecology', 'Psychiatry', 'ENT', 'Ophthalmology', 'Dental', 'Oncology', 'Endocrinology']).map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="adp-field">
                <label>Medical registration number</label>
                <input type="text" placeholder="e.g. MCI-12345" value={regNumber} onChange={e => setRegNumber(e.target.value)} />
              </div>
            </div>
            <div className="adp-field adp-mb12">
              <label>Qualifications — press Enter after each</label>
              <TagInput tags={qualifications} onChange={setQualifications} placeholder="Add qualification..." />
            </div>
            <div className="adp-g2">
              <div className="adp-field">
                <label>Languages spoken — press Enter after each</label>
                <TagInput tags={languages} onChange={setLanguages} placeholder="Add language..." />
              </div>
              <div className="adp-field">
                <label>Short bio (shown to patients)</label>
                <textarea
                  placeholder="Brief professional summary, specialisations, awards..."
                  maxLength={250}
                  value={bio}
                  onChange={e => setBio(e.target.value)}
                  rows={3}
                />
              </div>
            </div>
          </div>

          {/* SECTION 3: Availability Schedule */}
          <div className="adp-card">
            <div className="adp-sec-hdr">
              Availability schedule
              <span className="adp-sec-badge">{schedMode === 'weekly' ? 'Weekly recurring' : 'Specific dates'}</span>
            </div>

            {/* Mode Toggle */}
            <div className="adp-sched-toggle">
              <button
                type="button"
                className={`adp-smt-btn${schedMode === 'weekly' ? ' active' : ''}`}
                onClick={() => setSchedMode('weekly')}
              >
                <svg viewBox="0 0 16 16"><path d="M1 2h14v12H1zm0 4h14M5 2v12M11 2v12" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" /></svg>
                Weekly recurring days
              </button>
              <button
                type="button"
                className={`adp-smt-btn${schedMode === 'monthly' ? ' active' : ''}`}
                onClick={() => setSchedMode('monthly')}
              >
                <svg viewBox="0 0 16 16"><path d="M1 2h14v12H1zm0 4h14M4 0v4M12 0v4" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" /></svg>
                Specific dates (monthly)
              </button>
            </div>

            {/* Weekly View */}
            {schedMode === 'weekly' && (
              <div>
                <div className="adp-sched-hint">
                  Toggle each day on/off. Set the start time and end time for each active day.
                </div>
                <div className="adp-week-grid">
                  {DAYS.map(day => {
                    const s = dayState[day];
                    return (
                      <div key={day} className={`adp-week-row${s.on ? ' active' : ''}`}>
                        <div className="adp-week-row-hdr">
                          <div className="adp-week-day-name">{day}</div>
                          <div className="adp-week-time-area">
                            {s.on ? (
                              <div className="adp-week-time-group">
                                <label>Start</label>
                                <input type="time" value={s.start} onChange={e => updDay(day, 'start', e.target.value)} />
                                <span className="adp-week-sep">to</span>
                                <label>End</label>
                                <input type="time" value={s.end} onChange={e => updDay(day, 'end', e.target.value)} />
                              </div>
                            ) : (
                              <span className="adp-week-off">Not available — toggle to enable</span>
                            )}
                          </div>
                          <div className="adp-week-toggle-area">
                            <button
                              type="button"
                              className={`adp-tog${s.on ? ' on' : ''}`}
                              onClick={() => toggleDay(day)}
                            ><div className="adp-tog-knob" /></button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Monthly View */}
            {schedMode === 'monthly' && (
              <div>
                <div className="adp-sched-hint">
                  Click dates on the calendar to mark specific available days. Set a common start time and end time for all selected dates.
                </div>
                <div className="adp-month-layout">
                  <div>
                    <MiniCalendar selectedDates={selectedDates} onToggle={toggleDate} />
                    <div className="adp-sel-dates-area" style={{ marginTop: 10 }}>
                      <div className="adp-sel-dates-label">Selected dates</div>
                      <div className="adp-sel-dates-chips">
                        {selectedDates.length === 0
                          ? <span className="adp-no-dates">No dates selected yet. Click dates on the calendar above.</span>
                          : selectedDates.map(ds => {
                            const [y, m, d] = ds.split('-');
                            return (
                              <span key={ds} className="adp-date-chip">
                                {parseInt(d)} {MONTHS_S[parseInt(m) - 1]} {y}
                                <button type="button" onClick={() => removeDate(ds)}>×</button>
                              </span>
                            );
                          })
                        }
                      </div>
                    </div>
                  </div>
                  <div style={{ maxHeight: "60vh", overflowY: "auto" }} >
                    {selectedDates?.map(ds => {
                      const [y, m, d] = ds.split('-');
                      return (<div className="adp-time-settings-card">
                        <div className="adp-ts-title">Time settings - {parseInt(d)} {MONTHS_S[parseInt(m) - 1]} {y}</div>
                        <div className="adp-g2">
                          <div className="adp-field">
                            <label>Start time</label>
                            <input type="time" value={selectedDayTimes?.find(item => item.date === ds)?.start} onChange={e => updateTime(ds, e.target.value, null)} />
                          </div>
                          <div className="adp-field">
                            <label>End time</label>
                            <input type="time" value={selectedDayTimes?.find(item => item.date === ds)?.end} onChange={e => updateTime(ds, null, e.target.value)} />
                          </div>
                        </div>
                      </div>)
                    })}
                  </div>

                </div>
              </div>
            )}
          </div>

          {/* SECTION 4: Branch Assignment & Fee */}
          <div className="adp-card">
            <div className="adp-sec-hdr">Branch assignment &amp; consultation fee</div>
            <div className="adp-g2">
              <div className="adp-field">
                <label>Assign to branches</label>
                <div className="adp-branch-list">
                  {[
                    { name: 'Apollo Haldia', loc: 'Haldia, West Bengal' },
                    { name: 'Apollo Kolkata', loc: 'Salt Lake, Kolkata' },
                    { name: 'Apollo Durgapur', loc: 'City Centre, Durgapur' },
                  ].map((b, i) => (
                    <label
                      key={i}
                      className={`adp-branch-item${assignedBranches.includes(i) ? ' checked' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={assignedBranches.includes(i)}
                        onChange={() => toggleBranch(i)}
                      />
                      <div className="adp-branch-info">
                        <div className="adp-branch-name">{b.name}</div>
                        <div className="adp-branch-loc">{b.loc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div className="adp-field">
                  <label>Consultation fee (₹)</label>
                  <div className="adp-pfx">
                    <span className="adp-pfx-sym">₹</span>
                    <input type="number" placeholder="500" min="0" value={consultationFee} onChange={e => setConsultationFee(e.target.value)} />
                  </div>
                </div>
                <div className="adp-field">
                  <label>Appointment mode</label>
                  <select value={appointmentMode} onChange={e => setAppointmentMode(e.target.value)}>
                    <option>In-person only</option>
                    <option>Video call only</option>
                    <option>Both in-person &amp; video</option>
                  </select>
                </div>
                <div className="adp-field">
                  <label>Max patients per day</label>
                  <input type="number" placeholder="e.g. 20" min="1" max="200" value={maxPerDay} onChange={e => setMaxPerDay(e.target.value)} />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* ── RIGHT SIDEBAR ── */}
        <div className="adp-col-side">

          {/* Publishing status */}
          <div className="adp-card adp-card--sm">
            <div className="adp-sec-hdr">Publishing status</div>
            <div className="adp-status-sw">
              <button
                type="button"
                className={`adp-ss-btn adp-ss-pub${publishStatus === 'pub' ? ' active' : ''}`}
                onClick={() => setPublishStatus('pub')}
              >Publish now</button>
              <button
                type="button"
                className={`adp-ss-btn adp-ss-drf${publishStatus === 'drf' ? ' active' : ''}`}
                onClick={() => setPublishStatus('drf')}
              >Save as draft</button>
            </div>
            <div className="adp-status-info">
              {publishStatus === 'pub'
                ? 'Doctor profile will go live on the patient app immediately after saving.'
                : 'Profile saved but hidden from patients. Publish manually when ready.'}
            </div>
          </div>

          {/* Live preview */}
          <div className="adp-card adp-card--sm">
            <div className="adp-sec-hdr">Live preview</div>
            <div className="adp-preview-card">
              <div className="adp-prev-doc-hdr">
                <div className="adp-prev-av">{previewInitials}</div>
                <div>
                  <div className="adp-prev-name">{previewName}</div>
                  <div className="adp-prev-spec">{specialty || 'Specialty not set'}</div>
                </div>
              </div>
              {[
                ['Experience', experience ? `${experience} yrs` : '—'],
                ['Consultation fee', consultationFee ? `₹${consultationFee}` : '—'],
                ['Schedule mode', schedMode === 'weekly' ? 'Weekly' : 'Specific dates'],
                ['Available days', previewDays],
                ['Branches', previewBranch],
                ['Status', publishStatus === 'pub' ? 'Will publish' : 'Draft only'],
              ].map(([lbl, val]) => (
                <div key={lbl} className="adp-prev-row">
                  <span className="adp-prev-lbl">{lbl}</span>
                  <span className="adp-prev-val" style={lbl === 'Status' ? { color: publishStatus === 'pub' ? '#0F6E56' : '#185FA5' } : {}}>{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Completion checklist */}
          <div className="adp-card adp-card--sm">
            <div className="adp-sec-hdr">Completion checklist</div>
            <div className="adp-checklist">
              {checks.map(c => (
                <div key={c.label} className={`adp-check-item${c.done ? ' done' : ''}`}>
                  <div className="adp-check-dot">
                    <svg viewBox="0 0 12 12" fill="none">
                      <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span>{c.label}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
