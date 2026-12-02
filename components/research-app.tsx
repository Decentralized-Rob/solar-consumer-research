"use client";

import { useState } from "react";
import { stateSlug, states } from "../lib/content";
import { LatestResearchSection } from "./home/latest-research";
import styles from "./home/latest-research.module.css";
import { SiteHeader } from "./site-header";

export function ResearchApp() {
  const [stateCode, setStateCode] = useState("");
  const selectedState = states.find((state) => state.code === stateCode);

  return (
    <div className="home-shell">
      <SiteHeader />
      <main id="top">
        <LatestResearchSection />
        <section id="start" className={`home-wrap ${styles.stateFinder}`} aria-labelledby="home-state-finder-title">
          <div id="resource-directory" className={styles.stateCopy}>
            <h2 id="home-state-finder-title">Find help in your state</h2>
            <p>Find official complaint channels, consumer agencies, and solar research for your state.</p>
          </div>
          <div className={styles.stateControl}>
            <label htmlFor="home-state-select">State</label>
            <select id="home-state-select" value={stateCode} onChange={(event) => setStateCode(event.target.value)}>
              <option value="" disabled>Choose a state</option>
              {states.map((state) => <option key={state.code} value={state.code}>{state.name}</option>)}
            </select>
            <a className="home-state-page-link" href={selectedState ? `/states/${stateSlug(selectedState.name)}` : "/resources"}>
              {selectedState ? `Open the ${selectedState.name} page` : "Browse all states"} →
            </a>
          </div>
        </section>
        {/* Preserve existing contact links to the email in the shared footer. */}
        <div id="questions" />
      </main>
    </div>
  );
}
