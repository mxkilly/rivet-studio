const donationAmounts = ["$25", "$50", "$100", "$250", "Other"];

const volunteerShifts = [
  { time: "Sat 9:00", role: "Door knocking · North district", status: "Open" },
  { time: "Sat 11:00", role: "Phone bank · Central", status: "Open" },
  { time: "Sat 14:00", role: "Drop-off points · East", status: "Open" },
  { time: "Sun 10:00", role: "Community canvass · South", status: "Filled" },
  { time: "Sun 13:00", role: "Sign waving · Main st.", status: "Filled" },
  { time: "Sun 16:00", role: "Data entry · HQ", status: "Open" },
];

const policyPositions = [
  {
    title: "Housing",
    summary:
      "Expand below-market rental stock in every ward, with priority for families displaced by redevelopment.",
    status: "Published · live",
  },
  {
    title: "Transit",
    summary:
      "Extend the east-line bus route to the industrial corridor by Q2, with fare caps for students and seniors.",
    status: "In review",
  },
  {
    title: "Public safety",
    summary:
      "Fund community responders for non-violent calls and expand crisis-intervention training across precincts.",
    status: "Draft",
  },
];

const recentDonors = [
  { name: "A. Rostami", amount: "$500", when: "2h ago", recurring: true },
  { name: "J. Delgado", amount: "$100", when: "5h ago", recurring: false },
  { name: "M. Okonkwo", amount: "$25", when: "1d ago", recurring: true },
  { name: "S. Chen", amount: "$250", when: "2d ago", recurring: false },
  { name: "D. Ibrahim", amount: "$75", when: "3d ago", recurring: true },
];

export function CampaignMock() {
  return (
    <div className="mock mock--campaign">
      {/* Sidebar */}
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

        <div className="cv-metrics">
          <div className="cv-stat">
            <strong>$340k</strong>
            <span>Raised · 112% of goal</span>
          </div>
          <div className="cv-stat">
            <strong>2.1k</strong>
            <span>Volunteers signed up</span>
          </div>
          <div className="cv-stat">
            <strong>68%</strong>
            <span>Email open rate</span>
          </div>
        </div>

        <div className="cv-user">
          <span className="cv-avatar cv-avatar--peach">TM</span>
          <span className="cv-user-text">
            <strong>Tariq Mahmood</strong>
            <em>Campaign manager</em>
          </span>
        </div>
      </aside>

      {/* Main */}
      <div className="cv-main">
        <div className="cv-top">
          <div>
            <span className="cv-crumb">Home / Dashboard</span>
            <h3>October fundraising report</h3>
            <p className="cv-top-sub">
              $340k raised this month across 4,200 donations — 81% from first-time donors.
            </p>
          </div>
          <div className="cv-top-right">
            <span className="cv-search">
              <i />
              Search donors &amp; volunteers
            </span>
            <span className="cv-date">Oct 31, 2026</span>
            <span className="cv-avatar cv-avatar--dark">EV</span>
          </div>
        </div>

        <div className="cv-stats">
          <div className="cv-stat-card cv-stat-card--primary">
            <span className="cv-stat-label">Total raised</span>
            <strong className="cv-stat-value">$340,000</strong>
            <em className="cv-stat-delta is-up">+12% vs. September</em>
            <div className="cv-progress">
              <i style={{ width: "112%" }} />
            </div>
          </div>
          <div className="cv-stat-card">
            <span className="cv-stat-label">New donors</span>
            <strong className="cv-stat-value">2,100</strong>
            <em className="cv-stat-delta">480 recurring</em>
          </div>
          <div className="cv-stat-card">
            <span className="cv-stat-label">Email open rate</span>
            <strong className="cv-stat-value">68%</strong>
            <em className="cv-stat-delta is-up">+14 pts vs. last month</em>
          </div>
        </div>

        <div className="cv-grid">
          <section className="cv-card cv-donate">
            <div className="cv-card-head">
              <h4>Donate to the campaign</h4>
              <span className="cv-link">View finance report →</span>
            </div>
            <div className="cv-donate-body">
              <div className="cv-pills">
                {donationAmounts.map((v, i) => (
                  <span key={v} className={`cv-pill${i === 1 ? " is-active" : ""}`}>
                    {v}
                  </span>
                ))}
              </div>
              <label className="cv-field">
                <span>Custom amount</span>
                <input className="cv-input" type="text" defaultValue="50" />
              </label>
              <label className="cv-field cv-field--check">
                <input type="checkbox" defaultChecked />
                <span>Make this a monthly gift</span>
              </label>
              <span className="cv-btn cv-btn--dark cv-btn--full">Donate securely →</span>
              <p className="cv-fine">
                Powered by Stripe · 2.2% + 30¢ processing · Receipt emailed automatically
              </p>
            </div>
          </section>

          <aside className="cv-rail">
            <section className="cv-card cv-shifts">
              <div className="cv-card-head">
                <h4>Volunteer shifts</h4>
                <span className="cv-count">312 open shifts</span>
              </div>
              <ul className="cv-list">
                {volunteerShifts.map((row) => (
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
                <h4>Policy positions</h4>
                <span className="cv-count">3 positions</span>
              </div>
              <div className="cv-policy-body">
                {policyPositions.map((position) => (
                  <div key={position.title} className="cv-policy-item">
                    <span className="cv-policy-title">{position.title}</span>
                    <p>{position.summary}</p>
                    <span className={`cv-pill cv-pill--${position.status.includes("live") ? "green" : position.status === "In review" ? "amber" : "slate"}`}>
                      {position.status}
                    </span>
                  </div>
                ))}
              </div>
              <div className="cv-ai-actions">
                <span className="cv-btn cv-btn--dark">Edit draft</span>
                <span className="cv-btn">Preview</span>
              </div>
            </section>

            <section className="cv-card cv-donors">
              <div className="cv-card-head">
                <h4>Recent supporters</h4>
                <span className="cv-count">4,200 donors</span>
              </div>
              <ul className="cv-list cv-list--donors">
                {recentDonors.map((donor) => (
                  <li key={donor.name} className="cv-row cv-row--donor">
                    <span className="cv-row-name">
                      <strong>{donor.name}</strong>
                      <em>{donor.when}</em>
                    </span>
                    <span className="cv-row-amount">{donor.amount}</span>
                    {donor.recurring ? <span className="cv-chip cv-chip--tiny cv-chip--green">Monthly</span> : null}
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
