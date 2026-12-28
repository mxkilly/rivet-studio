function ChairArt() {
  return (
    <svg
      className="cd-chair"
      viewBox="0 0 420 360"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="38" y="58" width="344" height="254" fill="#EAE3D5" />
      <g stroke="#D9D0BE" strokeWidth="1">
        <path d="M38 122H382M38 186H382M38 250H382M124 58V312M210 58V312M296 58V312" />
      </g>
      <text x="56" y="84" fill="#9B917D" fontFamily="ui-monospace, monospace" fontSize="9" letterSpacing="1.4">
        ALDER / 03
      </text>
      <ellipse cx="214" cy="288" rx="128" ry="14" fill="#D8CEBB" />

      {/* Backrest cushion */}
      <g transform="rotate(-11 190 152)">
        <rect x="128" y="72" width="128" height="150" rx="30" fill="#637558" />
        <path d="M154 96C182 86 214 88 238 100" stroke="#7C8F70" strokeWidth="5" strokeLinecap="round" />
        <path d="M158 172C186 164 222 164 248 174" stroke="#4E5F45" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      </g>

      {/* Seat cushion */}
      <rect x="128" y="184" width="176" height="58" rx="20" fill="#728568" />
      <path d="M154 202C188 194 246 194 280 202" stroke="#899B7E" strokeWidth="5" strokeLinecap="round" />
      <path d="M140 226H292" stroke="#5A6C50" strokeWidth="3" strokeLinecap="round" opacity="0.55" />

      {/* Wooden frame + legs */}
      <path d="M126 194C112 162 110 124 122 98" stroke="#A3764A" strokeWidth="12" strokeLinecap="round" />
      <path d="M126 194C112 162 110 124 122 98" stroke="#C79A6B" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      <path d="M148 240L124 294" stroke="#8E6238" strokeWidth="11" strokeLinecap="round" />
      <path d="M302 238L334 290" stroke="#8E6238" strokeWidth="11" strokeLinecap="round" />
      <path d="M172 240L166 298" stroke="#B08454" strokeWidth="9" strokeLinecap="round" />
      <path d="M282 238L294 290" stroke="#B08454" strokeWidth="9" strokeLinecap="round" />
      <path d="M128 224C176 240 262 238 314 210" stroke="#A3764A" strokeWidth="11" strokeLinecap="round" />
      <path d="M128 224C176 240 262 238 314 210" stroke="#C79A6B" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
      <path d="M166 286L288 284" stroke="#B08454" strokeWidth="5" strokeLinecap="round" opacity="0.85" />

      {/* Cushion buttons */}
      <circle cx="186" cy="146" r="3.5" fill="#495A40" />
      <circle cx="222" cy="142" r="3.5" fill="#495A40" />
      <circle cx="206" cy="118" r="3.5" fill="#495A40" />

      <g transform="translate(326 270)">
        <rect x="0" y="0" width="40" height="26" rx="2" fill="#F5F1E8" stroke="#CFC5B2" />
        <path d="M8 17H32M8 17L13 12M8 17L13 22M32 17L27 12M32 17L27 22" stroke="#8A7F6C" strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

const swatches = [
  { name: "Moss bouclé", color: "#66775A", active: true },
  { name: "Ochre wool", color: "#C3974A", active: false },
  { name: "Slate linen", color: "#6E7B84", active: false },
  { name: "Clay weave", color: "#B0705A", active: false },
];

const reviews = [
  { author: "E. Rollins", rating: 5, text: "The best chair we own. Ages beautifully." },
  { author: "T. Moreau", rating: 5, text: "Shipped fast, assembly was minutes, feels heirloom-quality." },
  { author: "L. Park", rating: 4, text: "Gorgeous in person. Lead time was worth the wait." },
];

export function CedarMock() {
  return (
    <div className="mock mock--cedar">
      <header className="cd-nav">
        <span className="cd-brand">
          Cedar <i>&amp;</i> Stone
        </span>
        <div className="cd-links">
          <span>Seating</span>
          <span className="is-active">Lounge</span>
          <span>Tables</span>
          <span>Storage</span>
          <span>Journal</span>
        </div>
        <div className="cd-nav-right">
          <span>Search</span>
          <span className="cd-cart">
            Cart <b>2</b>
          </span>
        </div>
      </header>

      <div className="cd-main">
        <div className="cd-crumb">Shop / Lounge / Alder Lounge Chair</div>

        <div className="cd-grid">
          <div className="cd-gallery">
            <div className="cd-hero">
              <ChairArt />
              <span className="cd-badge">Made to order</span>
              <span className="cd-fig">No. 03 — Oiled white oak / Moss bouclé</span>
            </div>
            <div className="cd-thumbs">
              <div className="cd-thumb is-active">
                <ChairArt />
              </div>
              <div className="cd-thumb cd-thumb--swatch">
                {swatches.map((swatch) => (
                  <i key={swatch.name} style={{ background: swatch.color }} />
                ))}
                <span>4 finishes</span>
              </div>
              <div className="cd-thumb cd-thumb--dims">
                <svg viewBox="0 0 120 60" fill="none" aria-hidden="true">
                  <path d="M14 44H106M14 38V50M106 38V50M14 20V44M14 20L9 26M14 20L19 26M106 44V22M106 22L101 28M106 22L111 28" stroke="#867C69" strokeWidth="1.4" strokeLinecap="round" />
                  <text x="44" y="16" fill="#867C69" fontFamily="ui-monospace, monospace" fontSize="8">
                    74 cm
                  </text>
                </svg>
                <span>Dimensions</span>
              </div>
            </div>
          </div>

          <div className="cd-info">
            <span className="cd-collection">The Alder Collection · No. 03</span>
            <h3 className="cd-title">Alder Lounge Chair</h3>
            <p className="cd-rating">
              <span className="cd-stars">★★★★★</span> 4.9 <em>· 128 reviews</em>
            </p>
            <p className="cd-price">
              $1,840 <em>or 4 payments of $460</em>
            </p>
            <p className="cd-desc">
              A low, generous seat in solid white oak with a hand-shaped frame and a deep feather-wrapped
              cushion. Built to be sat in every day for the next twenty years.
            </p>

            <div className="cd-option">
              <div className="cd-option-head">
                <span>Upholstery</span>
                <strong>Moss bouclé</strong>
              </div>
              <div className="cd-swatches">
                {swatches.map((swatch, index) => (
                  <span key={swatch.name} className={swatch.active ? "is-active" : undefined}>
                    <i style={{ background: swatch.color }} />
                    <em>{String(index + 1).padStart(2, "0")}</em>
                  </span>
                ))}
              </div>
            </div>

            <div className="cd-option-row">
              <div>
                <span>Frame</span>
                <strong>Oiled white oak</strong>
              </div>
              <div>
                <span>Lead time</span>
                <strong>Ships in 4–6 weeks</strong>
              </div>
            </div>

            <div className="cd-actions">
              <span className="cd-add">Add to cart — $1,840</span>
              <span className="cd-save" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M12 20s-7-4.4-7-9.6A4.1 4.1 0 0 1 12 7.5a4.1 4.1 0 0 1 7 2.9C19 15.6 12 20 12 20Z" />
                </svg>
              </span>
            </div>

            <div className="cd-perks">
              <span>White-glove delivery</span>
              <span>10-year frame warranty</span>
              <span>30-day home trial</span>
            </div>

            <div className="cd-reviews">
              <span className="cd-section-head">What owners say</span>
              <ul className="cd-review-list">
                {reviews.map((review) => (
                  <li key={review.author} className="cd-review">
                    <span className="cd-review-author">
                      <strong>{review.author}</strong>
                      <span className="cd-review-rating">{Array(review.rating).fill("★").join("")}</span>
                    </span>
                    <p>{review.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
