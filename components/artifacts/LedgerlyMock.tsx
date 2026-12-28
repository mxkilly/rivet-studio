const months = [
  { label: "Oct", gross: 48, fees: 12, net: 36 },
  { label: "Nov", gross: 59, fees: 14, net: 45 },
  { label: "Dec", gross: 54, fees: 13, net: 41 },
  { label: "Jan", gross: 69, fees: 16, net: 53 },
  { label: "Feb", gross: 78, fees: 17, net: 61 },
  { label: "Mar", gross: 92, fees: 20, net: 72 },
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
  { creator: "Mara Ellison", initials: "ME", channel: "Shopify", gross: "$18,420.00", fees: "−$1,106.20", net: "$17,313.80", status: "Scheduled", date: "Mar 28" },
  { creator: "Otis & Wren", initials: "OW", channel: "Stripe", gross: "$11,860.50", fees: "−$683.14", net: "$11,177.36", status: "Scheduled", date: "Mar 28" },
  { creator: "Field Notes Co.", initials: "FN", channel: "Gumroad", gross: "$6,240.00", fees: "−$312.00", net: "$5,928.00", status: "Review", date: "Mar 27" },
  { creator: "Luna Vale", initials: "LV", channel: "Patreon", gross: "$4,980.00", fees: "−$249.00", net: "$4,731.00", status: "Review", date: "Mar 26" },
  { creator: "Studio Prisma", initials: "SP", channel: "TikTok Shop", gross: "$3,200.00", fees: "−$192.00", net: "$3,008.00", status: "Paid", date: "Mar 25" },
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
          <span className="ld-nav-item">Taxes</span>
        </div>

        <div className="ld-metrics">
          <div className="ld-stat">
            <strong>$2.4M</strong>
            <span>Payouts reconciled</span>
          </div>
          <div className="ld-stat">
            <strong>82%</strong>
            <span>Faster month-end close</span>
          </div>
          <div className="ld-stat">
            <strong>4.9 / 5</strong>
            <span>Support rating</span>
          </div>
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
            <span className="ld-stat-label">Available balance</span>
            <strong className="ld-stat-value">$184,290.12</strong>
            <em className="ld-stat-delta"><b>+2.4%</b> vs February</em>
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
            <span className="ld-stat-label">Next payout run</span>
            <strong className="ld-stat-value">$42,180.00</strong>
            <em className="ld-stat-delta">Mar 28 · 14 creators</em>
            <div className="ld-stat-foot">
              <span className="ld-mini-avatar">ME</span>
              <span className="ld-mini-avatar">OW</span>
              <span className="ld-mini-avatar">FN</span>
              <span className="ld-mini-avatar">LV</span>
              <span className="ld-mini-avatar">+10</span>
            </div>
          </div>
          <div className="ld-stat">
            <span className="ld-stat-label">Reconciled</span>
            <strong className="ld-stat-value">94.2%</strong>
            <div className="ld-progress">
              <i style={{ width: "94.2%" }} />
            </div>
            <em className="ld-stat-delta">38 of 41 statements matched</em>
          </div>
        </div>

        <div className="ld-grid">
          <section className="ld-panel ld-chart">
            <div className="ld-panel-head">
              <div>
                <h4>Payout volume</h4>
                <span>Last 6 months · Gross vs. net</span>
              </div>
              <div className="ld-legend">
                <span><i className="is-net" /> Net</span>
                <span><i className="is-fee" /> Fees</span>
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
                        style={{ height: `${month.gross}%` }}
                      >
                        <i style={{ height: `${(month.net / month.gross) * 100}%` }} />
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
              <h4>Revenue by channel</h4>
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
            <span className="ld-link">Open full ledger →</span>
          </div>
          <div className="ld-tr ld-tr--head">
            <span>Creator</span>
            <span>Channel</span>
            <span>Gross</span>
            <span>Fees</span>
            <span>Net</span>
            <span>Status</span>
            <span>Date</span>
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
                <span className={`ld-status${payout.status === "Review" ? " is-review" : payout.status === "Paid" ? " is-paid" : ""}`}>
                  {payout.status}
                </span>
              </span>
              <span>{payout.date}</span>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
