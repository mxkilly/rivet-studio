const scheduleRows = [
  {
    time: "09:00",
    initials: "RD",
    tone: "peach",
    name: "Rosa Delgado",
    detail: "Annual physical · Dr. Osei",
    status: "Checked in",
    statusTone: "green",
  },
  {
    time: "09:30",
    initials: "JW",
    tone: "blue",
    name: "James Whitfield",
    detail: "BP follow-up · Room 2",
    status: "In room",
    statusTone: "blue",
  },
  {
    time: "10:00",
    initials: "PN",
    tone: "sage",
    name: "Priya Nair",
    detail: "Virtual consult · 15 min",
    status: "Starts in 12m",
    statusTone: "neutral",
  },
  {
    time: "10:30",
    initials: "EC",
    tone: "sand",
    name: "Ethan Cole",
    detail: "New patient intake · 30 min",
    status: "Confirmed",
    statusTone: "neutral",
  },
  {
    time: "11:00",
    initials: "NK",
    tone: "blue",
    name: "Nora Kim",
    detail: "Lab review · Dr. Patel",
    status: "Confirmed",
    statusTone: "neutral",
  },
];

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
          </div>
          <div className="hb-top-right">
            <span className="hb-search">
              <i />
              Search patients
            </span>
            <span className="hb-date">Tue, Oct 14</span>
            <span className="hb-avatar hb-avatar--dark">AO</span>
          </div>
        </div>

        <div className="hb-stats">
          <div className="hb-stat">
            <span>Appointments today</span>
            <strong>28</strong>
            <em>3 slots still open</em>
          </div>
          <div className="hb-stat">
            <span>Checked in</span>
            <strong>11</strong>
            <em>2 patients in rooms</em>
          </div>
          <div className="hb-stat">
            <span>Waiting</span>
            <strong>4</strong>
            <em className="is-warn">1 needs triage</em>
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
                  <span className={`hb-chip hb-chip--${row.statusTone}`}>{row.status}</span>
                </li>
              ))}
            </ul>

            <div className="hb-schedule-foot">
              <span>Showing 4 of 28 appointments</span>
              <span className="hb-link">Open full day →</span>
            </div>
          </section>

          <aside className="hb-rail">
            <section className="hb-card hb-ai">
              <div className="hb-card-head">
                <h4>Intake summary</h4>
                <span className="hb-ai-tag">AI draft · review</span>
              </div>

              <div className="hb-patient">
                <span className="hb-avatar hb-avatar--peach">RD</span>
                <span>
                  <strong>Rosa Delgado</strong>
                  <em>54 · Annual physical · 09:00</em>
                </span>
              </div>

              <div className="hb-ai-box">
                <p>
                  <b>Visit reason</b>
                  Annual physical. Reports better sleep and lower-back stiffness.
                </p>
                <p>
                  <b>Medications</b>
                  Lisinopril 10mg · Vitamin D daily.
                </p>
                <p>
                  <b>Flag</b>
                  BP 138/86 at intake — recheck before visit.
                </p>
              </div>

              <div className="hb-ai-sources">
                <span className="hb-source-pill">2 sources</span>
                <span>Intake form · 2 pages</span>
              </div>

              <div className="hb-ai-actions">
                <span className="hb-btn hb-btn--dark">Approve &amp; save</span>
                <span className="hb-btn">Edit</span>
              </div>
            </section>

            <section className="hb-card hb-wait">
              <div className="hb-card-head">
                <h4>Waitlist</h4>
                <span className="hb-count">4 patients</span>
              </div>
              <div className="hb-wait-row">
                <span className="hb-avatar hb-avatar--sand">EC</span>
                <span className="hb-wait-text">
                  <strong>Ethan Cole</strong>
                  <em>New patient · 30 min</em>
                </span>
                <span className="hb-chip hb-chip--green">Offer 10:30</span>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
