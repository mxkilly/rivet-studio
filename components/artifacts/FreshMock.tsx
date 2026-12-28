const produceItems = [
  { name: "Honeycrisp apples", origin: "Local orchard · 12 mi", price: "$3.99 / lb", unit: "lb", active: true, added: 2 },
  { name: "Butternut squash", origin: "Valley farms · 40 mi", price: "$2.49 / lb", unit: "lb", active: false, added: 0 },
  { name: "Kale, curly", origin: "Greenhouse · 8 mi", price: "$2.79 / bunch", unit: "bunch", active: false, added: 0 },
  { name: "Gala apples", origin: "Local orchard · 12 mi", price: "$3.49 / lb", unit: "lb", active: false, added: 0 },
  { name: "Heirloom tomatoes", origin: "Riverdale farm · 6 mi", price: "$4.50 / lb", unit: "lb", active: false, added: 0 },
];

const staffPicks = [
  { name: "Maya Chen", role: "Owner", pick: "Honeycrisp apples", note: "Crisp, juicy, perfect for pies." },
  { name: "Omar Diallo", role: "Produce lead", pick: "Heirloom tomatoes", note: "Vine-ripened, picked Saturday morning." },
];

const deliverySlots = [
  { label: "Thu 10–12", active: false },
  { label: "Thu 2–4", active: false },
  { label: "Thu 4–6", active: true },
  { label: "Fri 9–11", active: false },
  { label: "Fri 2–5", active: false },
];

const cartItems = [
  { name: "Honeycrisp apples", qty: "2 lb", price: "$7.98" },
  { name: "Kale, curly", qty: "1 bunch", price: "$2.79" },
  { name: "Sourdough loaf", qty: "1", price: "$5.50" },
  { name: "Farm eggs (12)", qty: "1 carton", price: "$6.25" },
];

export function FreshMock() {
  return (
    <div className="mock mock--fresh">
      <aside className="fm-side">
        <div className="fm-brand">
          <span className="fm-brand-mark">FB</span>
          <span className="fm-brand-text">
            <strong>Fresh Basket</strong>
            <em>MARKET</em>
          </span>
        </div>

        <div className="fm-nav">
          <span className="fm-nav-label">Shop</span>
          <span className="fm-nav-item is-active">Produce</span>
          <span className="fm-nav-item">Dairy &amp; eggs</span>
          <span className="fm-nav-item">Bakery</span>
          <span className="fm-nav-item">Pantry</span>
          <span className="fm-nav-item">Meat &amp; seafood</span>
          <span className="fm-nav-label fm-nav-label--second">Account</span>
          <span className="fm-nav-item">Orders</span>
          <span className="fm-nav-item">Rewards</span>
          <span className="fm-nav-item">Delivery</span>
        </div>

        <div className="fm-metrics">
          <div className="fm-stat">
            <strong>14 min</strong>
            <span>Avg. checkout time</span>
          </div>
          <div className="fm-stat">
            <strong>4.7 / 5</strong>
            <span>Customer rating</span>
          </div>
          <div className="fm-stat">
            <strong>3</strong>
            <span>Neighborhood stores</span>
          </div>
        </div>

        <div className="fm-user">
          <span className="fm-avatar fm-avatar--sage">MC</span>
          <span className="fm-user-text">
            <strong>Maya Chen</strong>
            <em>Account holder · 1,240 pts</em>
          </span>
        </div>
      </aside>

      <div className="fm-main">
        <div className="fm-top">
          <div>
            <span className="fm-crumb">Shop / Produce</span>
            <h3>Seasonal produce</h3>
            <p className="fm-top-sub">
              Fresh from local farms this week. Delivery to Riverdale, North district &amp; East side.
            </p>
          </div>
          <div className="fm-top-right">
            <span className="fm-search">
              <i />
              Search groceries &amp; recipes
            </span>
            <span className="fm-date">Deliver Thu, Nov 5</span>
            <span className="fm-avatar fm-avatar--dark">MC</span>
          </div>
        </div>

        <div className="fm-stats">
          <div className="fm-stat-card fm-stat-card--primary">
            <span className="fm-stat-label">Items in cart</span>
            <strong className="fm-stat-value">4</strong>
            <em className="fm-stat-delta">$22.52 total</em>
            <div className="fm-cart-preview">
              {cartItems.map((item) => (
                <span key={item.name} className="fm-cart-item">
                  {item.qty} × {item.name.split(" ").slice(0, 2).join(" ")}
                </span>
              ))}
            </div>
          </div>
          <div className="fm-stat-card">
            <span className="fm-stat-label">Loyalty points</span>
            <strong className="fm-stat-value">1,240</strong>
            <em className="fm-stat-delta">$5 reward available</em>
          </div>
          <div className="fm-stat-card fm-stat-card--alert">
            <span className="fm-stat-label">Next delivery</span>
            <strong className="fm-stat-value">Thu 4–6pm</strong>
            <em className="fm-stat-delta">Riverdale branch</em>
          </div>
        </div>

        <div className="fm-grid">
          <section className="fm-card fm-products">
            <div className="fm-card-head">
              <h4>In season this week</h4>
              <span className="fm-view">Grid · List</span>
            </div>
            <ul className="fm-list">
              {produceItems.map((item) => (
                <li key={item.name} className={`fm-row${item.active ? " is-active" : ""}`}>
                  <span className="fm-row-name">
                    <strong>{item.name}</strong>
                    <em>{item.origin}</em>
                  </span>
                  <span className="fm-row-price">{item.price}</span>
                  <span className={`fm-chip fm-chip--${item.active ? "add" : "none"}`}>
                    {item.active ? `Added (${item.added})` : "+ Add"}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <aside className="fm-rail">
            <section className="fm-card fm-staff">
              <div className="fm-card-head">
                <h4>Staff picks</h4>
                <span className="fm-count">Maya recommends</span>
              </div>
              <div className="fm-staff-body">
                {staffPicks.map((pick) => (
                  <div key={pick.name} className="fm-staff-item">
                    <span className="fm-staff-name">
                      <strong>{pick.name}</strong>
                      <em>{pick.role}</em>
                    </span>
                    <p>{pick.pick} — {pick.note}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="fm-card fm-slot">
              <div className="fm-card-head">
                <h4>Delivery window</h4>
                <span className="fm-count">Thursday</span>
              </div>
              <div className="fm-slot-body">
                <div className="fm-slot-pills">
                  {deliverySlots.map((slot) => (
                    <span key={slot.label} className={`fm-slot-pill${slot.active ? " is-active" : ""}`}>
                      {slot.label}
                    </span>
                  ))}
                </div>
                <span className="fm-btn fm-btn--dark fm-btn--full">Confirm slot →</span>
                <p className="fm-fine">
                  Packed and dispatched from the nearest store. Free over $50.
                </p>
              </div>
            </section>

            <section className="fm-card fm-rewards">
              <div className="fm-card-head">
                <h4>Loyalty rewards</h4>
                <span className="fm-count">Silver tier</span>
              </div>
              <div className="fm-rewards-body">
                <div className="fm-progress">
                  <span>1,240 / 1,500 pts to Gold</span>
                  <div className="fm-progress-track">
                    <i style={{ width: "83%" }} />
                  </div>
                </div>
                <p className="fm-fine">
                  Earn 10 pts per $1 spent. Redeem at checkout — no app required.
                </p>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
