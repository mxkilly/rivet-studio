const months = [
  { label: "Oct", value: 48, net: 0.82 },
  { label: "Nov", value: 59, net: 0.84 },
  { label: "Dec", value: 54, net: 0.8 },
  { label: "Jan", value: 69, net: 0.86 },
  { label: "Feb", value: 78, net: 0.87 },
  { label: "Mar", value: 92, net: 0.88 },
];

const channels = [
  { name: "Shopify", amount: "$61,420", share: "33%", color: "#17795A" },
  { name: "Stripe", amount: "$48,310", share: "26%", color: "#2F5D50" },
  { name: "Gumroad", amount: "$27,840", share: "15%", color: "#6B8E7F" },
  { name: "Patreon", amount: "$19,260", share: "10%", color: "#B7791F" },
  { name: "Lemon Squeezy", amount: "$16,110", share: "9%", color: "#D9A35B" },
  { name: "TikTok Shop", amount: "$11,350", share: "7%", color: "#C9C7BE" },
];

const payouts = [
  { creator: "Mara Ellison", initials: "ME", channel: "Shopify", gross: "$18,420.00", fees: "−$1,106.20", net: "$17,313.80", status: "Scheduled" },
  { creator: "Otis & Wren", initials: "OW", channel: "Stripe", gross: "$11,860.50", fees: "−$683.14", net: "$11,177.36", status: "Scheduled" },
  { creator: "Field Notes Co.", initials: "FN", channel: "Gumroad", gross: "$6,240.00", fees: "−$312.00", net: "$5,928.00", status: "Review" },
];

export function LedgerlyMock() {
  return (
    <div className="mock mock--ledgerly">
      <aside className="ld-side">
        <div className="ld-brand">
          <span className="ld-brand-mark">
            <i />
            <i />
            <i />
          </span>
          <strong>ledgerly</strong>
        </div>

        <div className="ld-nav">
          <span className="ld-nav-label">Workspace</span>
          <span className="ld-nav-item">Overview</span>
          <span className="ld-nav-item is-active">Payouts</span>
          <span className="ld-nav-item">Ledger</span>
          <span className="ld-nav-item">Channels</span>
          <span className="ld-nav-item">Creators</span>
          <span className="ld-nav-label ld-nav-label--second">Finance</span>
          <span className="ld-nav-item">Reports</span>
          <span className="ld-nav-item">Integrations</span>
        </div>

        <div className="ld-side-card">
          <span className="ld-side-card-label">Books closed</span>
          <strong>February 2026</strong>
          <em>Exported to QuickBooks</em>
        </div>

        <div className="ld-user">
          <span className="ld-avatar">DR</span>
          <span>
            <strong>Daniel Reyes</strong>
            <em>Admin</em>
          </span>
        </div>
      </aside>

      <div className="ld-main">
        <div className="ld-top">
          <div>
            <h3>Payouts</h3>
            <p>Every creator payout, reconciled in one place.</p>
          </div>
          <div className="ld-top-right">
            <span className="ld-select">March 2026 <i>▾</i></span>
            <span className="ld-btn-dark">Export CSV</span>
          </div>
        </div>

        <div className="ld-stats">
          <div className="ld-stat ld-stat--primary">
            <span>Available balance</span>
            <strong>$184,290.12</strong>
            <em>
              <b>+2.4%</b> vs February
            </em>
            <div className="ld-stat-spark" aria-hidden="true">
              <i style={{ height: "34%" }} />
              <i style={{ height: "46%" }} />
              <i style={{ height: "40%" }} />
              <i style={{ height: "58%" }} />
              <i style={{ height: "66%" }} />
              <i style={{ height: "72%" }} />
              <i style={{ height: "88%" }} />
            </div>
          </div>
          <div className="ld-stat">
            <span>Next payout run</span>
            <strong>$42,180.00</strong>
            <em>Mar 28 · 14 creators</em>
            <div className="ld-stat-foot">
              <span className="ld-mini-avatar">ME</span>
              <span className="ld-mini-avatar">OW</span>
              <span className="ld-mini-avatar">FN</span>
              <span className="ld-mini-avatar">+11</span>
            </div>
          </div>
          <div className="ld-stat">
            <span>Reconciled</span>
            <strong>94.2%</strong>
            <div className="ld-progress">
              <i style={{ width: "94.2%" }} />
            </div>
            <em>38 of 41 statements matched</em>
          </div>
        </div>

        <div className="ld-grid">
          <section className="ld-panel ld-chart">
            <div className="ld-panel-head">
              <div>
                <h4>Payout volume</h4>
                <span>Last 6 months</span>
              </div>
              <div className="ld-legend">
                <span>
                  <i className="is-net" /> Net
                </span>
                <span>
                  <i className="is-fee" /> Fees
                </span>
              </div>
            </div>

            <div className="ld-chart-body">
              <div className="ld-yaxis">
                <span>$100k</span>
                <span>$50k</span>
                <span>$0</span>
              </div>
              <div className="ld-bars">
                {months.map((month, index) => (
                  <div className="ld-bar-col" key={month.label}>
                    <div className="ld-bar-track">
                      <div
                        className={`ld-bar${index === months.length - 1 ? " is-current" : ""}`}
                        style={{ height: `${month.value}%` }}
                      >
                        <i style={{ height: `${month.net * 100}%` }} />
                      </div>
                    </div>
                    <span>{month.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="ld-panel ld-channels">
            <div className="ld-panel-head">
              <h4>By channel</h4>
              <span>6 connected</span>
            </div>
            <ul>
              {channels.map((channel) => (
                <li key={channel.name}>
                  <i style={{ background: channel.color }} />
                  <span className="ld-channel-name">{channel.name}</span>
                  <strong>{channel.amount}</strong>
                  <em>{channel.share}</em>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="ld-panel ld-table">
          <div className="ld-panel-head">
            <h4>Upcoming payouts</h4>
            <span className="ld-link">Open ledger →</span>
          </div>
          <div className="ld-tr ld-tr--head">
            <span>Creator</span>
            <span>Channel</span>
            <span>Gross</span>
            <span>Fees</span>
            <span>Net</span>
            <span>Status</span>
          </div>
          {payouts.map((payout) => (
            <div className="ld-tr" key={payout.creator}>
              <span className="ld-creator">
                <span className="ld-avatar ld-avatar--soft">{payout.initials}</span>
                {payout.creator}
              </span>
              <span>{payout.channel}</span>
              <span>{payout.gross}</span>
              <span className="ld-fees">{payout.fees}</span>
              <span className="ld-net">{payout.net}</span>
              <span>
                <span className={`ld-status${payout.status === "Review" ? " is-review" : ""}`}>{payout.status}</span>
              </span>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
