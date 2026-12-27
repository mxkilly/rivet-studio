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
          <span className="ds-nav-label ds-nav-label--second">Family</span>
          <span className="ds-nav-item">Messages</span>
          <span className="ds-nav-item">Calendar</span>
        </div>

        <div className="ds-user">
          <span className="ds-avatar ds-avatar--peach">LN</span>
          <span className="ds-user-text">
            <strong>Dr. Lisa Ngo</strong>
            <em>Superintendent</em>
          </span>
        </div>
      </aside>

      <div className="ds-main">
        <div className="ds-top">
          <div>
            <span className="ds-crumb">District / Dashboard</span>
            <h3>District overview</h3>
          </div>
          <div className="ds-top-right">
            <span className="ds-search">
              <i />
              Search students
            </span>
            <span className="ds-date">Nov 5, 2026</span>
            <span className="ds-avatar ds-avatar--dark">LN</span>
          </div>
        </div>

        <div className="ds-stats">
          <div className="ds-stat">
            <span>Schools</span>
            <strong>6</strong>
            <em>All on one portal</em>
          </div>
          <div className="ds-stat">
            <span>Parent logins</span>
            <strong>94%</strong>
            <em>Portal activation</em>
          </div>
          <div className="ds-stat ds-stat--alert">
            <span>Office calls</span>
            <strong>−40%</strong>
            <em>vs. last term</em>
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
                Re-enrollment for the 2027–28 school year is now open. Families
                can register all children on one form, per school or district-wide.
              </p>
              <span className="ds-btn ds-btn--dark">Start enrollment →</span>
            </div>
          </section>

          <aside className="ds-rail">
            <section className="ds-card ds-lunch">
              <div className="ds-card-head">
                <h4>Lunch balances</h4>
                <span className="ds-count">4 accounts</span>
              </div>
              <ul className="ds-list">
                {[
                  { name: "Amara Ngo", balance: "$12.40", status: "ok" },
                  { name: "Tariq Ngo", balance: "$3.10", status: "low" },
                  { name: "Juno Ngo", balance: "$0.00", status: "due" },
                ].map((row) => (
                  <li key={row.name} className="ds-row">
                    <span className="ds-row-name">
                      <strong>{row.name}</strong>
                      <em>{row.balance}</em>
                    </span>
                    <span className={`ds-chip ds-chip--${row.status}`}>{row.status}</span>
                  </li>
                ))}
              </ul>
              <span className="ds-btn">Add funds →</span>
            </section>

            <section className="ds-card ds-messages">
              <div className="ds-card-head">
                <h4>Teacher messages</h4>
                <span className="ds-count">2 unread</span>
              </div>
              <ul className="ds-list">
                {[
                  { from: "Ms. Rivera · 3rd grade", text: "Field trip permission slip due Friday." },
                  { from: "Mr. Patel · Art", text: "Amara's portfolio is ready for review." },
                ].map((row, i) => (
                  <li key={i} className="ds-row ds-row--msg">
                    <span className="ds-row-name">
                      <strong>{row.from}</strong>
                      <em>{row.text}</em>
                    </span>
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
