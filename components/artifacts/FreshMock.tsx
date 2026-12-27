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
          <span className="fm-nav-item">Dairy</span>
          <span className="fm-nav-item">Bakery</span>
          <span className="fm-nav-item">Pantry</span>
          <span className="fm-nav-label fm-nav-label--second">Account</span>
          <span className="fm-nav-item">Orders</span>
          <span className="fm-nav-item">Rewards</span>
        </div>

        <div className="fm-user">
          <span className="fm-avatar fm-avatar--sage">MC</span>
          <span className="fm-user-text">
            <strong>Maya Chen</strong>
            <em>Account holder</em>
          </span>
        </div>
      </aside>

      <div className="fm-main">
        <div className="fm-top">
          <div>
            <span className="fm-crumb">Shop / Produce</span>
            <h3>Seasonal produce</h3>
          </div>
          <div className="fm-top-right">
            <span className="fm-search">
              <i />
              Search groceries
            </span>
            <span className="fm-date">Deliver Thu, Nov 5</span>
            <span className="fm-avatar fm-avatar--dark">MC</span>
          </div>
        </div>

        <div className="fm-stats">
          <div className="fm-stat">
            <span>Items in cart</span>
            <strong>4</strong>
            <em>$38.50 total</em>
          </div>
          <div className="fm-stat">
            <span>Loyalty points</span>
            <strong>1,240</strong>
            <em>$5 reward available</em>
          </div>
          <div className="fm-stat fm-stat--alert">
            <span>Next delivery</span>
            <strong>Thu 4–6pm</strong>
            <em>Riverdale branch</em>
          </div>
        </div>

        <div className="fm-grid">
          <section className="fm-card fm-products">
            <div className="fm-card-head">
              <h4>In season this week</h4>
              <span className="fm-view">Grid</span>
            </div>
            <ul className="fm-list">
              {[
                { name: "Honeycrisp apples", origin: "Local orchard", price: "$3.99 / lb", active: true },
                { name: "Butternut squash", origin: "Valley farms", price: "$2.49 / lb", active: false },
                { name: "Kale, curly", origin: "Greenhouse", price: "$2.79 / bunch", active: false },
                { name: "Gala apples", origin: "Local orchard", price: "$3.49 / lb", active: false },
              ].map((item) => (
                <li key={item.name} className={`fm-row${item.active ? " is-active" : ""}`}>
                  <span className="fm-row-name">
                    <strong>{item.name}</strong>
                    <em>{item.origin}</em>
                  </span>
                  <span className="fm-row-price">{item.price}</span>
                  <span className={`fm-chip fm-chip--${item.active ? "add" : "none"}`}>
                    {item.active ? "Added" : "+ Add"}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <aside className="fm-rail">
            <section className="fm-card fm-staff">
              <div className="fm-card-head">
                <h4>Staff pick</h4>
                <span className="fm-count">Maya recommends</span>
              </div>
              <div className="fm-staff-body">
                <p>
                  The Honeycrisp apples are from our usual orchard just north of
                  town — crisp, juicy, and ready for pies or lunchboxes.
                </p>
                <span className="fm-recipe">Recipe: apple crumble →</span>
              </div>
            </section>

            <section className="fm-card fm-slot">
              <div className="fm-card-head">
                <h4>Delivery window</h4>
                <span className="fm-count">Thursday</span>
              </div>
              <div className="fm-slot-body">
                <div className="fm-slot-pills">
                  {["Thu 10–12", "Thu 2–4", "Thu 4–6", "Fri 9–11"].map((v, i) => (
                    <span key={v} className={`fm-slot-pill${i === 2 ? " is-active" : ""}`}>
                      {v}
                    </span>
                  ))}
                </div>
                <span className="fm-btn fm-btn--dark">Confirm slot →</span>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
