"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, Check } from "lucide-react";

import { phases } from "@/lib/process";
import "../styles/light/process-explorer.css";
import "../styles/dark/process-explorer.css";

function DiscoverVisual() {
  return (
    <div className="px-doc">
      <div className="px-doc__bar">
        <span className="px-doc__tag">Project brief</span>
        <span className="px-doc__meta">v1.0 · one page</span>
      </div>
      <dl className="px-doc__rows">
        <div>
          <dt>Problem</dt>
          <dd>Patients wait days for a reply while staff juggle three tools.</dd>
        </div>
        <div>
          <dt>Success metric</dt>
          <dd>
            <strong>−38%</strong> admin time per clinician
          </dd>
        </div>
        <div>
          <dt>In scope</dt>
          <dd>Booking · triage · intake · reminders</dd>
        </div>
        <div>
          <dt>Out of scope</dt>
          <dd>Billing migration, native apps</dd>
        </div>
        <div>
          <dt>Fixed investment</dt>
          <dd>
            <strong>$28,000</strong> · 12 weeks
          </dd>
        </div>
      </dl>
      <div className="px-doc__sign">
        <span>Signed off by</span>
        <span className="px-doc__sign-chip">Client + Rivet · day 5</span>
      </div>
    </div>
  );
}

function BlueprintVisual() {
  return (
    <div className="px-flow">
      <div className="px-flow__head">
        <span>User flow · Booking</span>
        <span>v2 prototype</span>
      </div>
      <div className="px-flow__canvas">
        <div className="px-node">
          <div className="px-node__wire" aria-hidden="true">
            <i style={{ width: "44%" }} />
            <i style={{ width: "86%" }} />
            <i style={{ width: "70%" }} />
            <i style={{ width: "58%" }} />
          </div>
          <span>Home</span>
        </div>
        <span className="px-flow__arrow" aria-hidden="true">
          →
        </span>
        <div className="px-node is-key">
          <div className="px-node__wire" aria-hidden="true">
            <i style={{ width: "52%" }} />
            <i style={{ width: "92%" }} />
            <span className="px-node__slots">
              <b />
              <b />
              <b />
            </span>
          </div>
          <span>Choose time</span>
        </div>
        <span className="px-flow__arrow" aria-hidden="true">
          →
        </span>
        <div className="px-node">
          <div className="px-node__wire" aria-hidden="true">
            <i style={{ width: "38%" }} />
            <i style={{ width: "78%" }} />
            <i style={{ width: "66%" }} />
            <span className="px-node__btn" />
          </div>
          <span>Confirm</span>
        </div>
      </div>
      <div className="px-flow__foot">
        <span>Prototype tested with 6 patients</span>
        <span className="px-flow__pill">3 fixes before build</span>
      </div>
    </div>
  );
}

const demoItems = [
  { num: "01", name: "Waitlist & cancellation states", status: "Shipped", tone: "done" },
  { num: "02", name: "Intake form + draft summary", status: "Shipped", tone: "done" },
  { num: "03", name: "Front-desk day view", status: "In review", tone: "review" },
  { num: "04", name: "SMS reminder automation", status: "Next week", tone: "next" },
];

function BuildVisual() {
  return (
    <div className="px-demo">
      <div className="px-demo__head">
        <div>
          <span className="px-demo__eyebrow">Friday demo · Week 6</span>
          <strong>Booking flow, end to end</strong>
        </div>
        <span className="px-demo__live">
          <i aria-hidden="true" />
          Staging live
        </span>
      </div>
      <ul className="px-demo__list">
        {demoItems.map((item) => (
          <li key={item.num}>
            <span className="px-demo__num">{item.num}</span>
            <span className="px-demo__name">{item.name}</span>
            <em className={`px-demo__status is-${item.tone}`}>{item.status}</em>
          </li>
        ))}
      </ul>
      <div className="px-demo__foot">
        <span>Scope shipped</span>
        <div className="px-demo__bar" aria-hidden="true">
          <i style={{ width: "78%" }} />
        </div>
        <strong>78%</strong>
      </div>
    </div>
  );
}

const launchItems = [
  "Accessibility pass — WCAG 2.2 AA",
  "Lighthouse mobile ≥ 95 on key templates",
  "Analytics events firing, dashboards shared",
  "Redirects mapped, DNS lowered, SSL live",
  "Repo, accounts, and walkthroughs handed over",
];

function LaunchVisual() {
  return (
    <div className="px-launch">
      <div className="px-launch__head">
        <div>
          <span>Go-live checklist</span>
          <strong>Launch week</strong>
        </div>
        <span className="px-launch__badge">Day 0</span>
      </div>
      <ul className="px-launch__list">
        {launchItems.map((item) => (
          <li key={item}>
            <span className="px-launch__check" aria-hidden="true">
              <Check size={11} strokeWidth={3} />
            </span>
            {item}
          </li>
        ))}
      </ul>
      <div className="px-launch__foot">
        <span>
          <i className="live-dot" aria-hidden="true" />
          Launch cover active
        </span>
        <span>30 days</span>
      </div>
    </div>
  );
}

const visuals: Record<string, React.ReactNode> = {
  "01": <DiscoverVisual />,
  "02": <BlueprintVisual />,
  "03": <BuildVisual />,
  "04": <LaunchVisual />,
};

export function ProcessExplorer() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const focusTab = (index: number) => {
    const next = (index + phases.length) % phases.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        event.preventDefault();
        focusTab(index + 1);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        event.preventDefault();
        focusTab(index - 1);
        break;
      case "Home":
        event.preventDefault();
        focusTab(0);
        break;
      case "End":
        event.preventDefault();
        focusTab(phases.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <div className="explorer">
      <div className="explorer__tabs">
        <div className="explorer__tablist" role="tablist" aria-label="Project phases">
          {phases.map((phase, index) => {
          const selected = active === index;
          return (
            <button
              key={phase.number}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`phase-tab-${phase.number}`}
              aria-selected={selected}
              aria-controls={`phase-panel-${phase.number}`}
              tabIndex={selected ? 0 : -1}
              className={`explorer__tab${selected ? " is-active" : ""}`}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              <span className="explorer__tab-num">{phase.number}</span>
              <span className="explorer__tab-text">
                <span className="explorer__tab-name">{phase.name}</span>
                <span className="explorer__tab-window">{phase.window}</span>
              </span>
              <ArrowRight className="explorer__tab-arrow" size={18} aria-hidden="true" strokeWidth={1.8} />
            </button>
          );
        })}
        </div>
        <p className="explorer__hint">Four phases · one fixed quote · no hand-offs</p>
      </div>

      <div className="explorer__stage">
        {phases.map((phase, index) => {
          const selected = active === index;
          return (
            <div
              key={phase.number}
              role="tabpanel"
              id={`phase-panel-${phase.number}`}
              aria-labelledby={`phase-tab-${phase.number}`}
              hidden={!selected}
              className="explorer__panel"
            >
              <div className="explorer__copy">
                <p className="explorer__window">
                  Phase {phase.number} · {phase.window}
                </p>
                <h2 className="explorer__title">{phase.title}</h2>
                <p className="explorer__summary">{phase.summary}</p>

                <div className="explorer__deliverables">
                  <p className="explorer__deliverables-label">You leave with</p>
                  <ul>
                    {phase.deliverables.map((deliverable) => (
                      <li key={deliverable}>
                        <Check size={15} aria-hidden="true" strokeWidth={2.4} />
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="explorer__visual" aria-hidden="true">
                {visuals[phase.number]}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
