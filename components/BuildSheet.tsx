"use client";

import "../styles/light/build-sheet.css";
import "../styles/dark/build-sheet.css";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { AppWindow, ArrowRight, ArrowUpRight, Globe, ShoppingBag, Workflow } from "lucide-react";
import { buildSheets as defaultBuildSheets, type BuildSheet, type BuildTypeId } from "@/lib/build-sheets";

const tabIcons = {
  website: Globe,
  "web-app": AppWindow,
  ecommerce: ShoppingBag,
  automation: Workflow,
} satisfies Record<BuildTypeId, typeof Globe>;

type BuildSheetProps = {
  /** Admin-editable estimator sheets; falls back to the static defaults. */
  sheets?: BuildSheet[];
};

export function BuildSheet({ sheets = defaultBuildSheets }: BuildSheetProps) {
  const [selectedId, setSelectedId] = useState<BuildTypeId>(sheets[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const selected = sheets.find((sheet) => sheet.id === selectedId) ?? sheets[0];
  const selectedIndex = sheets.findIndex((sheet) => sheet.id === selected.id);
  const SelectedIcon = tabIcons[selected.id];

  const selectByIndex = (index: number) => {
    const nextIndex = (index + sheets.length) % sheets.length;
    setSelectedId(sheets[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        selectByIndex(index + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        selectByIndex(index - 1);
        break;
      case "Home":
        event.preventDefault();
        selectByIndex(0);
        break;
      case "End":
        event.preventDefault();
        selectByIndex(sheets.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <div className="build-sheet" id="build-sheet" aria-label="Build sheet — live project estimator">
      <div className="build-sheet__bar on-dark theme-carbon">
        <span className="build-sheet__bar-title">
          <span className="build-sheet__bar-mark" aria-hidden="true" />
          Build sheet — live estimate
        </span>
        <span className="build-sheet__bar-meta">Ballpark figures · Fixed after blueprint</span>
      </div>

      <div className="build-sheet__tabs" role="tablist" aria-label="What are you building?">
        {sheets.map((sheet, index) => {
          const Icon = tabIcons[sheet.id];
          const isSelected = sheet.id === selected.id;
          return (
            <button
              key={sheet.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`build-tab-${sheet.id}`}
              aria-selected={isSelected}
              aria-controls="build-panel"
              tabIndex={isSelected ? 0 : -1}
              className={`build-sheet__tab${isSelected ? " is-selected" : ""}`}
              onClick={() => setSelectedId(sheet.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              <span className="build-sheet__tab-index" aria-hidden="true">
                0{index + 1}
              </span>
              <Icon className="build-sheet__tab-icon" size={18} aria-hidden="true" strokeWidth={1.7} />
              <span className="build-sheet__tab-label">{sheet.label}</span>
            </button>
          );
        })}
      </div>

      <div
        key={selected.id}
        className="build-sheet__panel"
        id="build-panel"
        role="tabpanel"
        aria-labelledby={`build-tab-${selected.id}`}
        tabIndex={0}
      >
        <div className="build-sheet__main">
          <div className="build-sheet__main-top">
            <span className="build-sheet__kicker">Selected build</span>
            <span className="build-sheet__code">BS–0{selectedIndex + 1} / {selected.shortLabel}</span>
          </div>

          <div className="build-sheet__title-row">
            <span className="build-sheet__icon" aria-hidden="true">
              <SelectedIcon size={24} strokeWidth={1.6} />
            </span>
            <h2 className="build-sheet__title">{selected.label}</h2>
          </div>

          <p className="build-sheet__bestfor">{selected.bestFor}.</p>
          <p className="build-sheet__note">{selected.note}</p>

          <div className="build-sheet__stack">
            <span className="build-sheet__stack-label">Typical stack</span>
            <ul aria-label="Typical stack">
              {selected.stack.split(" · ").map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="build-sheet__estimate">
          <p className="build-sheet__estimate-label">Estimated investment</p>
          <p className="build-sheet__price">{selected.price}</p>
          <p className="build-sheet__price-note">Typical range in USD, before scope is confirmed</p>

          <dl className="build-sheet__specs">
            <div>
              <dt>Timeline</dt>
              <dd>{selected.timeline}</dd>
            </div>
            <div>
              <dt>Core team</dt>
              <dd>{selected.team}</dd>
            </div>
          </dl>

          <div className="build-sheet__actions">
            <Link href={`/contact?type=${selected.id}`} className="btn btn-primary build-sheet__cta">
              Put this in my brief
              <ArrowUpRight className="icon-arrow" aria-hidden="true" strokeWidth={2.2} />
            </Link>
            <Link href="/pricing" className="build-sheet__link">
              How we price
              <ArrowRight size={15} aria-hidden="true" strokeWidth={2} />
            </Link>
          </div>

          <p className="build-sheet__footnote">
            No commitment. A fixed quote follows the blueprint.
          </p>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {selected.label}: estimated investment {selected.price}, timeline {selected.timeline}.
      </p>
    </div>
  );
}
