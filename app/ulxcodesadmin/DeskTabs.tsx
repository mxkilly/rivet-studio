"use client";

import { Children, useState } from "react";

type DeskTabProps = {
  id: string;
  label: string;
  children: React.ReactNode;
};

// DeskTab is a marker: it only carries the id + label so DeskTabs can build
// the nav and decide which panel is visible. The content renders server-side;
// DeskTabs toggles visibility client-side with zero extra scroll.
export function DeskTab({ children }: DeskTabProps) {
  return <span style={{ display: "none" }}>{children}</span>;
}

export function DeskTabs({
  children,
  defaultActive,
  readOnly = false,
}: {
  children: React.ReactNode;
  defaultActive: string;
  readOnly?: boolean;
}) {
  const [active, setActive] = useState(defaultActive);
  const tabs = Children.toArray(children) as Array<React.ReactElement<DeskTabProps>>;

  return (
    <div className="desk-tabs">
      <nav className="desk-tabs__nav" aria-label="Settings">
        {tabs.map((tab) => (
          <button
            key={tab.props.id}
            type="button"
            className={`desk-tabs__tab${active === tab.props.id ? " is-active" : ""}`}
            aria-pressed={active === tab.props.id}
            onClick={() => setActive(tab.props.id)}
          >
            {tab.props.label}
          </button>
        ))}
      </nav>
      {tabs.map((tab) => (
        <section
          key={tab.props.id}
          className="desk-tabs__panel"
          hidden={active !== tab.props.id}
        >
          {readOnly ? (
            <fieldset className="desk__form-fieldset" disabled>
              {tab.props.children}
            </fieldset>
          ) : (
            tab.props.children
          )}
        </section>
      ))}
    </div>
  );
}