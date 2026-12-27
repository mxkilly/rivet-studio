import type { ReactNode } from "react";
import "../../styles/light/artifacts.css";
import "../../styles/dark/artifacts.css";

import { HarborMock } from "./HarborMock";
import { LedgerlyMock } from "./LedgerlyMock";
import { CedarMock } from "./CedarMock";
import { NorthlineMock } from "./NorthlineMock";
import { CampaignMock } from "./CampaignMock";
import { FreshMock } from "./FreshMock";
import { DistrictMock } from "./DistrictMock";
import { projectArtifacts } from "@/lib/artifacts";

const mocks: Record<string, ReactNode> = {
  "harbor-health": <HarborMock />,
  ledgerly: <LedgerlyMock />,
  "cedar-and-stone": <CedarMock />,
  "northline-ops": <NorthlineMock />,
  "campaign-portfolio": <CampaignMock />,
  "fresh-market": <FreshMock />,
  "district-hub": <DistrictMock />,
};

type ProjectArtifactProps = {
  slug: string;
  alt: string;
  className?: string;
};

/**
 * Code-native product artifact. The mock is drawn entirely in HTML/CSS/SVG at
 * a 64em design width and scales fluidly with its container (container query
 * units), so it stays crisp from 320px to 1400px with no image payload.
 */
export function ProjectArtifact({ slug, alt, className = "" }: ProjectArtifactProps) {
  const meta = projectArtifacts[slug] ?? { url: "app.rivet.studio", fig: "PRODUCT UI" };
  const mock = mocks[slug] ?? mocks["harbor-health"];

  return (
    <div className={`artifact-frame ${className}`.trim()}>
      <div className="artifact-canvas" role="img" aria-label={alt}>
        <div className="artifact" aria-hidden="true">
          <div className="artifact__chrome">
            <span className="artifact__dots">
              <i />
              <i />
              <i />
            </span>
            <span className="artifact__url">
              <svg viewBox="0 0 12 12" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="1.3">
                <rect x="2.2" y="5.2" width="7.6" height="5.2" rx="1.2" />
                <path d="M4 5.2V3.8a2 2 0 0 1 4 0v1.4" />
              </svg>
              {meta.url}
            </span>
            <span className="artifact__fig">{meta.fig}</span>
          </div>
          <div className="artifact__body">{mock}</div>
        </div>
      </div>
    </div>
  );
}
