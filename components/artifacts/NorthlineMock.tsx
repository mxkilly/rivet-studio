const crews = [
  {
    id: "Crew 12",
    lead: "Marcus B. + 2",
    route: "Route A · 5 stops",
    next: "1240 Elm St · 11:20",
    progress: 62,
    status: "On site",
    tone: "green",
    jobs: 14,
  },
  {
    id: "Crew 07",
    lead: "Dana K. + 1",
    route: "Route C · 8 stops",
    next: "88 Harbor Rd · 11:45",
    progress: 35,
    status: "En route",
    tone: "blue",
    jobs: 12,
  },
  {
    id: "Crew 19",
    lead: "Luis M. + 2",
    route: "Route B · 6 stops",
    next: "510 Pine Ave · 12:10",
    progress: 80,
    status: "On site",
    tone: "green",
    jobs: 16,
  },
  {
    id: "Crew 23",
    lead: "Ada O. + 1",
    route: "Route D · 4 stops",
    next: "77 Quarry Ln · 12:25",
    progress: 20,
    status: "Delayed",
    tone: "amber",
    jobs: 8,
  },
  {
    id: "Crew 31",
    lead: "Renee T. + 2",
    route: "Route E · 7 stops",
    next: "310 Oak St · 10:40",
    progress: 90,
    status: "On site",
    tone: "green",
    jobs: 11,
  },
];

function MapArt() {
  return (
    <svg className="nl-map-svg" viewBox="0 0 320 250" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
      <rect width="320" height="250" fill="#DFE8E7" />
      <path d="M0 208C62 182 132 226 214 200S296 178 320 188V250H0Z" fill="#C7DBDF" />
      <g fill="#D4E1DF">
        <rect x="16" y="24" width="58" height="44" rx="4" />
        <rect x="96" y="16" width="72" height="52" rx="4" />
        <rect x="192" y="22" width="76" height="46" rx="4" />
        <rect x="18" y="102" width="52" height="42" rx="4" />
        <rect x="96" y="96" width="66" height="36" rx="4" />
        <rect x="186" y="96" width="58" height="40" rx="4" />
        <rect x="266" y="92" width="44" height="48" rx="4" />
        <rect x="92" y="160" width="84" height="38" rx="4" />
        <rect x="204" y="160" width="66" height="34" rx="4" />
      </g>
      <rect x="12" y="70" width="46" height="20" rx="6" fill="#C9DEcf" />
      <g stroke="#F8FAF9" strokeWidth="7" strokeLinecap="round">
        <path d="M-8 82H330" />
        <path d="M-8 152H330" />
        <path d="M82 -8L68 260" />
        <path d="M178 -8L190 260" />
        <path d="M272 -8L254 260" />
      </g>
      <g stroke="#EDF3F2" strokeWidth="3" strokeLinecap="round">
        <path d="M-8 52H330" />
        <path d="M-8 196H330" />
        <path d="M128 -8L118 260" />
        <path d="M226 -8L220 260" />
      </g>
      <g stroke="#F8FAF9" strokeWidth="4" strokeLinecap="round">
        <path d="M240 84L292 148" />
      </g>
      <text x="222" y="236" fill="#7C9AA3" fontFamily="ui-monospace, monospace" fontSize="7" letterSpacing="1">
        WILLAMETTE
      </text>

      {/* Route */}
      <path
        d="M42 184L70 152L118 148L136 104L180 86L214 112L250 138L282 122"
        stroke="#132238"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[
        [42, 184],
        [70, 152],
        [118, 148],
        [136, 104],
        [180, 86],
        [250, 138],
        [282, 122],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4.2" fill="#E9A13B" stroke="#132238" strokeWidth="1.6" />
      ))}
      <circle cx="214" cy="112" r="17" fill="#E9A13B" opacity="0.22" />
      <circle cx="214" cy="112" r="10" fill="#132238" />
      <circle cx="214" cy="112" r="4" fill="#E9A13B" />
      <g transform="translate(230 92)">
        <rect width="66" height="22" rx="4" fill="#132238" />
        <text x="8" y="14" fill="#F2F4F3" fontFamily="ui-monospace, monospace" fontSize="7.5" letterSpacing="0.4">
          Crew 12 · 0.6 mi
        </text>
      </g>
    </svg>
  );
}

export function NorthlineMock() {
  return (
    <div className="mock mock--northline">
      <aside className="nl-side">
        <div className="nl-brand">
          <span className="nl-brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M5 19V5l14 14V5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span>
            <strong>NORTHLINE</strong>
            <em>FIELD OPS</em>
          </span>
        </div>

        <div className="nl-nav">
          <span className="nl-nav-label">Operations</span>
          <span className="nl-nav-item is-active">Dispatch</span>
          <span className="nl-nav-item">Jobs</span>
          <span className="nl-nav-item">Crews</span>
          <span className="nl-nav-item">Map</span>
          <span className="nl-nav-item">Reports</span>
          <span className="nl-nav-label nl-nav-label--second">Billing</span>
          <span className="nl-nav-item">Invoices</span>
          <span className="nl-nav-item">Clients</span>
          <span className="nl-nav-item">Fleet</span>
        </div>

        <div className="nl-metrics">
          <div className="nl-stat">
            <strong>320</strong>
            <span>Crews onboarded</span>
          </div>
          <div className="nl-stat">
            <strong>96.4%</strong>
            <span>On-time arrival</span>
          </div>
          <div className="nl-stat">
            <strong>6.2 hrs</strong>
            <span>Saved per dispatcher</span>
          </div>
        </div>

        <div className="nl-user">
          <span className="nl-avatar">KA</span>
          <span>
            <strong>K. Alvarez</strong>
            <em>Dispatch lead</em>
          </span>
        </div>
      </aside>

      <div className="nl-main">
        <div className="nl-top">
          <div>
            <span className="nl-crumb">Operations / Dispatch</span>
            <h3>Tuesday board</h3>
            <p className="nl-top-sub">
              142 jobs today · 87 complete · 3 need attention.
            </p>
          </div>
          <div className="nl-top-right">
            <span className="nl-live">
              <i />
              Live · 42 crews active
            </span>
            <span className="nl-btn">+ New job</span>
          </div>
        </div>

        <div className="nl-stats">
          <div>
            <span>Jobs today</span>
            <strong>142</strong>
            <em>87 complete</em>
          </div>
          <div>
            <span>On-time arrival</span>
            <strong>96.4%</strong>
            <em>+1.8% this week</em>
          </div>
          <div className="is-alert">
            <span>Needs attention</span>
            <strong>3</strong>
            <em>2 late · 1 access blocked</em>
          </div>
        </div>

        <div className="nl-grid">
          <section className="nl-panel nl-routes">
            <div className="nl-panel-head">
              <h4>Routes in motion</h4>
              <span className="nl-link">All 42 crews →</span>
            </div>
            <ul>
              {crews.map((crew) => (
                <li key={crew.id} className="nl-crew">
                  <div className="nl-crew-top">
                    <span className="nl-crew-id">
                      <strong>{crew.id}</strong>
                      <em>{crew.lead}</em>
                    </span>
                    <span className={`nl-status nl-status--${crew.tone}`}>{crew.status}</span>
                  </div>
                  <div className="nl-crew-mid">
                    <span>{crew.route}</span>
                    <span>Next: {crew.next}</span>
                  </div>
                  <div className="nl-crew-bottom">
                    <span>{crew.jobs} jobs today</span>
                  </div>
                  <div className="nl-progress">
                    <i style={{ width: `${crew.progress}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <div className="nl-right">
            <section className="nl-map">
              <MapArt />
              <span className="nl-map-chip nl-map-chip--left">Sector 4 · 11:08</span>
              <span className="nl-map-chip nl-map-chip--right">Live map</span>
            </section>

            <section className="nl-ai">
              <span className="nl-ai-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" strokeLinecap="round" />
                  <circle cx="12" cy="12" r="2.4" />
                </svg>
              </span>
              <div>
                <strong>12 client reports drafted</strong>
                <span>From today&apos;s photos and field notes. Ready for review.</span>
              </div>
              <span className="nl-btn nl-btn--ghost">Review</span>
            </section>

            <section className="nl-alerts">
              <div className="nl-panel-head">
                <h4>Exceptions</h4>
                <span className="nl-link">View all →</span>
              </div>
              <ul className="nl-alert-list">
                <li className="nl-alert-row nl-alert-row--warn">
                  <span className="nl-alert-time">10:42</span>
                  <span className="nl-alert-text">
                    <strong>Crew 23</strong> — access blocked at 77 Quarry Ln. Client notified.
                  </span>
                </li>
                <li className="nl-alert-row nl-alert-row--info">
                  <span className="nl-alert-time">09:18</span>
                  <span className="nl-alert-text">
                    <strong>Crew 07</strong> — running 12 min behind on Route C.
                  </span>
                </li>
                <li className="nl-alert-row nl-alert-row--ok">
                  <span className="nl-alert-time">08:50</span>
                  <span className="nl-alert-text">
                    <strong>Crew 12</strong> — job complete at 1240 Elm St. Proof uploaded.
                  </span>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
