function DonationPill({ active }: { active?: boolean }) {
  return (
    <span
      className={`cv-pill${active ? " is-active" : ""}`}
    >
      $50
    </span>
  );
}

export function CampaignMock() {
  return (
    <div className="mock mock--campaign">
      <aside className="cv-side">
        <div className="cv-brand">
          <span className="cv-brand-mark">EV</span>
          <span className="cv-brand-text">
            <strong>Elena</strong>
            <em>VANCE</em>
          </span>
        </div>

        <div className="cv-nav">
          <span className="cv-nav-label">Campaign</span>
          <span className="cv-nav-item is-active">Home</span>
          <span className="cv-nav-item">Policy</span>
          <span className="cv-nav-item">Donate</span>
          <span className="cv-nav-item">Volunteer</span>
          <span className="cv-nav-label cv-nav-label--second">Team</span>
          <span className="cv-nav-item">Press kit</span>
          <span className="cv-nav-item">Contact</span>
        </div>

        <div className="cv-user">
          <span className="cv-avatar cv-avatar--peach">TM</span>
          <span className="cv-user-text">
            <strong>Tariq Mahmood</strong>
            <em>Campaign manager</em>
          </span>
        </div>
      </aside>

      <div className="cv-main">
        <div className="cv-top">
          <div>
            <span className="cv-crumb">Home / Dashboard</span>
            <h3>October fundraising report</h3>
          </div>
          <div className="cv-top-right">
            <span className="cv-search">
              <i />
              Search donors
            </span>
            <span className="cv-date">Oct 31, 2026</span>
            <span className="cv-avatar cv-avatar--dark">EV</span>
          </div>
        </div>

        <div className="cv-stats">
          <div className="cv-stat">
            <span>Raised this month</span>
            <strong>$340k</strong>
            <em>12% above goal</em>
          </div>
          <div className="cv-stat">
            <span>New donors</span>
            <strong>2.1k</strong>
            <em>480 recurring</em>
          </div>
          <div className="cv-stat cv-stat--alert">
            <span>Email open rate</span>
            <strong>68%</strong>
            <em>vs. 54% last month</em>
          </div>
        </div>

        <div className="cv-grid">
          <section className="cv-card cv-donate">
            <div className="cv-card-head">
              <h4>Donate</h4>
              <div className="cv-pills">
                {["$25", "$50", "$100", "Other"].map((v, i) => (
                  <DonationPill key={v} active={i === 1} />
                ))}
              </div>
            </div>
            <div className="cv-donate-body">
              <label className="cv-field">
                <span>Amount</span>
                <input className="cv-input" type="text" defaultValue="50" />
              </label>
              <label className="cv-field cv-field--check">
                <input type="checkbox" defaultChecked />
                <span>Make this a monthly gift</span>
              </label>
              <span className="cv-btn cv-btn--dark">Donate securely →</span>
            </div>
          </section>

          <aside className="cv-rail">
            <section className="cv-card cv-volunteer">
              <div className="cv-card-head">
                <h4>Volunteer shifts</h4>
                <span className="cv-count">312 open</span>
              </div>
              <ul className="cv-list">
                {[
                  { time: "Sat 9:00", role: "Door knocking · North district", status: "Open" },
                  { time: "Sat 13:00", role: "Phone bank · Central", status: "Open" },
                  { time: "Sun 10:00", role: "Drop-off points · East", status: "Filled" },
                ].map((row) => (
                  <li key={row.time} className="cv-row">
                    <span className="cv-row-time">{row.time}</span>
                    <span className="cv-row-text">
                      <strong>{row.role}</strong>
                      <em>{row.status}</em>
                    </span>
                    <span className={`cv-chip cv-chip--${row.status === "Open" ? "open" : "filled"}`}>
                      {row.status}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="cv-card cv-policy">
              <div className="cv-card-head">
                <h4>Policy position</h4>
                <span className="cv-ai-tag">Published · live</span>
              </div>
              <div className="cv-policy-body">
                <p>
                  <b>Housing</b> — Expand below-market rental stock in every ward,
                  with priority for families displaced by redevelopment.
                </p>
                <p>
                  <b>Transit</b> — Extend the east-line bus route to the
                  industrial corridor by Q2.
                </p>
              </div>
              <div className="cv-ai-actions">
                <span className="cv-btn cv-btn--dark">Edit draft</span>
                <span className="cv-btn">Preview</span>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
