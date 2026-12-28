const scheduleRows = [
  {
    time: "09:00",
    initials: "RD",
    tone: "peach",
    name: "Rosa Delgado",
    detail: "Annual physical · Dr. Osei",
    status: "Checked in",
    statusTone: "green",
    room: "Room 3",
  },
  {
    time: "09:30",
    initials: "JW",
    tone: "blue",
    name: "James Whitfield",
    detail: "BP follow-up · Room 2",
    status: "In room",
    statusTone: "blue",
    room: "Room 2",
  },
  {
    time: "10:00",
    initials: "PN",
    tone: "sage",
    name: "Priya Nair",
    detail: "Virtual consult · 15 min",
    status: "Starts in 12m",
    statusTone: "neutral",
    room: "Telehealth",
  },
  {
    time: "10:30",
    initials: "EC",
    tone: "sand",
    name: "Ethan Cole",
    detail: "New patient intake · 30 min",
    status: "Confirmed",
    statusTone: "neutral",
    room: "Room 4",
  },
  {
    time: "11:00",
    initials: "NK",
    tone: "blue",
    name: "Nora Kim",
    detail: "Lab review · Dr. Patel",
    status: "Confirmed",
    statusTone: "neutral",
    room: "Room 1",
  },
  {
    time: "11:30",
    initials: "LM",
    tone: "peach",
    name: "Luis Mendez",
    detail: "Diabetes check-in · 20 min",
    status: "Arrived",
    statusTone: "green",
    room: "Room 2",
  },
];

const waitlist = [
  { name: "Ethan Cole", detail: "New patient · 30 min", offer: "Offer 10:30" },
  { name: "Samira Patel", detail: "Follow-up · 15 min", offer: "Offer 11:00" },
  { name: "Derek Low", detail: "Physical therapy · 45 min", offer: "Offer 11:15" },
];

const intakeDraft = {
  patient: "Rosa Delgado",
  meta: "54 · Annual physical · 09:00",
  reason: "Annual physical. Reports better sleep and lower-back stiffness.",
  medications: "Lisinopril 10mg · Vitamin D daily.",
  flag: "BP 138/86 at intake — recheck before visit.",
  sources: ["Intake form · 2 pages", "Pharmacy record · 1 entry"],
};

export function HarborMock() {
  return (
    <div className="mock mock--harbor">
      <aside className="hb-side">
        <div className="hb-brand">
          <span className="hb-brand-mark">h</span>
          <span className="hb-brand-text">
            <strong>harbor</strong>
            <em>HEALTH</em>
          </span>
        </div>

        <div className="hb-nav">
          <span className="hb-nav-label">Clinic</span>
          <span className="hb-nav-item">Overview</span>
          <span className="hb-nav-item is-active">Schedule</span>
          <span className="hb-nav-item">Patients</span>
          <span className="hb-nav-item">Intake</span>
          <span className="hb-nav-item">Messages</span>
          <span className="hb-nav-label hb-nav-label--second">Manage</span>
          <span className="hb-nav-item">Reports</span>
          <span className="hb-nav-item">Team</span>
          <span className="hb-nav-item">Billing</span>
        </div>

        <div className="hb-metrics">
          <div className="hb-stat">
            <strong>40</strong>
            <span>Clinicians</span>
          </div>
          <div className="hb-stat">
            <strong>−38%</strong>
            <span>Admin time saved</span>
          </div>
          <div className="hb-stat">
            <strong>4.8 / 5</strong>
            <span>Patient rating</span>
          </div>
        </div>

        <div className="hb-user">
          <span className="hb-avatar hb-avatar--sage">MC</span>
          <span className="hb-user-text">
            <strong>Maya Chen</strong>
            <em>Care coordinator</em>
          </span>
        </div>
      </aside>

      <div className="hb-main">
        <div className="hb-top">
          <div>
            <span className="hb-crumb">Schedule / Today</span>
            <h3>Tuesday clinic</h3>
            <p className="hb-top-sub">
              28 appointments today · 3 slots open · 1 patient needs triage.
            </p>
          </div>
          <div className="hb-top-right">
            <span className="hb-search">
              <i />
              Search patients &amp; records
            </span>
            <span className="hb-date">Tue, Oct 14</span>
            <span className="hb-avatar hb-avatar--dark">AO</span>
          </div>
        </div>

        <div className="hb-stats">
          <div className="hb-stat-card hb-stat-card--primary">
            <span className="hb-stat-label">Appointments today</span>
            <strong className="hb-stat-value">28</strong>
            <em className="hb-stat-delta">3 slots still open</em>
            <div className="hb-progress">
              <i style={{ width: "89%" }} />
            </div>
          </div>
          <div className="hb-stat-card">
            <span className="hb-stat-label">Checked in</span>
            <strong className="hb-stat-value">11</strong>
            <em className="hb-stat-delta">2 patients in rooms</em>
          </div>
          <div className="hb-stat-card hb-stat-card--alert">
            <span className="hb-stat-label">Waiting</span>
            <strong className="hb-stat-value">4</strong>
            <em className="hb-stat-delta is-warn">1 needs triage</em>
          </div>
        </div>

        <div className="hb-grid">
          <section className="hb-card hb-schedule">
            <div className="hb-card-head">
              <h4>Next up</h4>
              <div className="hb-pills">
                <span className="is-on">All</span>
                <span>In person</span>
                <span>Virtual</span>
              </div>
            </div>
            <ul className="hb-list">
              {scheduleRows.map((row) => (
                <li key={row.time} className="hb-row">
                  <span className="hb-row-time">{row.time}</span>
                  <span className={`hb-avatar hb-avatar--${row.tone}`}>{row.initials}</span>
                  <span className="hb-row-text">
                    <strong>{row.name}</strong>
                    <em>{row.detail}</em>
                  </span>
                  <span className="hb-row-room">{row.room}</span>
                  <span className={`hb-chip hb-chip--${row.statusTone}`}>{row.status}</span>
                </li>
              ))}
            </ul>
            <div className="hb-schedule-foot">
              <span>Showing 6 of 28 appointments</span>
              <span className="hb-link">Open full day →</span>
            </div>
          </section>

          <aside className="hb-rail">
            <section className="hb-card hb-ai">
              <div className="hb-card-head">
                <h4>AI intake summary</h4>
                <span className="hb-ai-tag">AI draft · pending review</span>
              </div>
              <div className="hb-patient">
                <span className="hb-avatar hb-avatar--peach">RD</span>
                <span>
                  <strong>{intakeDraft.patient}</strong>
                  <em>{intakeDraft.meta}</em>
                </span>
              </div>
              <div className="hb-ai-box">
                <p>
                  <b>Visit reason</b>
                  {intakeDraft.reason}
                </p>
                <p>
                  <b>Medications</b>
                  {intakeDraft.medications}
                </p>
                <p>
                  <b>Flag</b>
                  {intakeDraft.flag}
                </p>
              </div>
              <div className="hb-ai-sources">
                {intakeDraft.sources.map((s) => (
                  <span key={s} className="hb-source-pill">{s}</span>
                ))}
              </div>
              <div className="hb-ai-actions">
                <span className="hb-btn hb-btn--dark hb-btn--full">Approve &amp; save</span>
                <span className="hb-btn">Edit</span>
              </div>
            </section>

            <section className="hb-card hb-wait">
              <div className="hb-card-head">
                <h4>Smart waitlist</h4>
                <span className="hb-count">{waitlist.length} patients</span>
              </div>
              <ul className="hb-wait-list">
                {waitlist.map((row) => (
                  <li key={row.name} className="hb-wait-row">
                    <span className="hb-avatar hb-avatar--sand">EC</span>
                    <span className="hb-wait-text">
                      <strong>{row.name}</strong>
                      <em>{row.detail}</em>
                    </span>
                    <span className="hb-chip hb-chip--green">{row.offer}</span>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
