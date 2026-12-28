const lunchBalances = [
  { name: "Amara Ngo", grade: "3rd · Room 12", balance: "$12.40", status: "ok" },
  { name: "Tariq Ngo", grade: "5th · Room 8", balance: "$3.10", status: "low" },
  { name: "Juno Ngo", grade: "K · Room 3", balance: "$0.00", status: "due" },
  { name: "Leo Chen", grade: "4th · Room 10", balance: "$18.90", status: "ok" },
];

const teacherMessages = [
  { from: "Ms. Rivera · 3rd grade", time: "9:14 AM", text: "Field trip permission slip due Friday." },
  { from: "Mr. Patel · Art", time: "Yesterday", text: "Amara's portfolio is ready for review." },
  { from: "Ms. Okoro · Counselor", time: "Tue 3:20 PM", text: "Middle school course selection opens Monday." },
];

const schools = [
  { name: "Riverdale Elementary", students: 412, status: "open" },
  { name: "North district Middle", students: 538, status: "open" },
  { name: "Eastside High", students: 824, status: "open" },
  { name: "Westgate Elementary", students: 367, status: "open" },
  { name: "Riverdale Prep", students: 210, status: "open" },
];

export function DistrictMock() {
  return (
    <div className="mock mock--district">
      <aside className="ds-side">
        <div className="ds-brand">
          <span className="ds-brand-mark">RP</span>
          <span className="ds-brand-text">
            <strong>Riverdale</strong>
            <em>PUBLIC SCHOOLS</em>
          </span>
        </div>

        <div className="ds-nav">
          <span className="ds-nav-label">Portal</span>
          <span className="ds-nav-item is-active">Dashboard</span>
          <span className="ds-nav-item">Enrollment</span>
          <span className="ds-nav-item">Payments</span>
          <span className="ds-nav-item">Attendance</span>
          <span className="ds-nav-item">Calendar</span>
          <span className="ds-nav-label ds-nav-label--second">Family</span>
          <span className="ds-nav-item">Messages</span>
          <span className="ds-nav-item">Health</span>
          <span className="ds-nav-item">Transport</span>
        </div>

        <div className="ds-metrics">
          <div className="ds-stat">
            <strong>6</strong>
            <span>Schools unified</span>
          </div>
          <div className="ds-stat">
            <strong>94%</strong>
            <span>Parent activation</span>
          </div>
          <div className="ds-stat">
            <strong>−40%</strong>
            <span>Office phone calls</span>
          </div>
        </div>

        <div className="ds-user">
          <span className="ds-avatar ds-avatar--peach">LN</span>
          <span className="ds-user-text">
            <strong>Dr. Lisa Ngo</strong>
            <em>Superintendent · 3 children</em>
          </span>
        </div>
      </aside>

      <div className="ds-main">
        <div className="ds-top">
          <div>
            <span className="ds-crumb">District / Dashboard</span>
            <h3>District overview</h3>
            <p className="ds-top-sub">
              6 schools · 2,351 students · 187 staff · Portal live since Sept 2026.
            </p>
          </div>
          <div className="ds-top-right">
            <span className="ds-search">
              <i />
              Search students, staff &amp; records
            </span>
            <span className="ds-date">Nov 5, 2026</span>
            <span className="ds-avatar ds-avatar--dark">LN</span>
          </div>
        </div>

        <div className="ds-stats">
          <div className="ds-stat-card ds-stat-card--primary">
            <span className="ds-stat-label">Parent logins</span>
            <strong className="ds-stat-value">94%</strong>
            <em className="ds-stat-delta is-up">+22 pts vs. last term</em>
            <div className="ds-progress">
              <i style={{ width: "94%" }} />
            </div>
          </div>
          <div className="ds-stat-card">
            <span className="ds-stat-label">Inbound calls</span>
            <strong className="ds-stat-value">−40%</strong>
            <em className="ds-stat-delta">vs. last term</em>
          </div>
          <div className="ds-stat-card ds-stat-card--alert">
            <span className="ds-stat-label">Lunch balances due</span>
            <strong className="ds-stat-value">12</strong>
            <em className="ds-stat-delta">Across 4 families</em>
          </div>
        </div>

        <div className="ds-grid">
          <section className="ds-card ds-enroll">
            <div className="ds-card-head">
              <h4>Enrollment</h4>
              <span className="ds-open">Open · K–12</span>
            </div>
            <div className="ds-enroll-body">
              <p>
                Re-enrollment for the 2027–28 school year is now open. Families can register all children on one
                form — per school or district-wide — and upload documents directly.
              </p>
              <span className="ds-btn ds-btn--dark ds-btn--full">Start enrollment →</span>
              <p className="ds-fine">
                Deadline: Feb 14, 2027 · One login covers all schools in the district.
              </p>
            </div>
          </section>

          <aside className="ds-rail">
            <section className="ds-card ds-lunch">
              <div className="ds-card-head">
                <h4>Lunch balances</h4>
                <span className="ds-count">4 accounts</span>
              </div>
              <ul className="ds-list">
                {lunchBalances.map((row) => (
                  <li key={row.name} className="ds-row">
                    <span className="ds-row-name">
                      <strong>{row.name}</strong>
                      <em>{row.grade}</em>
                    </span>
                    <span className="ds-row-balance">{row.balance}</span>
                    <span className={`ds-chip ds-chip--${row.status}`}>{row.status}</span>
                  </li>
                ))}
              </ul>
              <span className="ds-btn ds-btn--full">Add funds →</span>
            </section>

            <section className="ds-card ds-messages">
              <div className="ds-card-head">
                <h4>Teacher messages</h4>
                <span className="ds-count">3 unread</span>
              </div>
              <ul className="ds-list">
                {teacherMessages.map((row) => (
                  <li key={row.from} className="ds-row ds-row--msg">
                    <span className="ds-row-name">
                      <strong>{row.from}</strong>
                      <em>{row.time}</em>
                    </span>
                    <span className="ds-row-text">{row.text}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="ds-card ds-schools">
              <div className="ds-card-head">
                <h4>District schools</h4>
                <span className="ds-count">All systems live</span>
              </div>
              <ul className="ds-list ds-list--schools">
                {schools.slice(0, 5).map((row) => (
                  <li key={row.name} className="ds-row ds-row--school">
                    <span className="ds-row-name">{row.name}</span>
                    <span className="ds-row-students">{row.students} students</span>
                    <span className="ds-chip ds-chip--ok">Online</span>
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
