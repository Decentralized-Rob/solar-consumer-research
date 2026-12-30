"use client";

import { useEffect, useState } from "react";
import groups from "../content/solar-comparison.json";

type Item = (typeof groups)[number]["items"][number];

function BillLinks({ bill, refs }: { bill: string; refs: Item["filedRefs"] }) {
  return (
    <div className="solar-refs">
      {refs.map(({ lines, page }) => (
        <a
          key={lines}
          href={
            "https://malegislature.gov/Bills/194/" + bill + ".pdf#page=" + page
          }
        >
          {bill.replace("H", "H.")} · lines {lines}
        </a>
      ))}
    </div>
  );
}

function matches(item: Item, query: string) {
  const words = [
    item.id,
    item.question,
    item.change,
    item.filed,
    item.house,
    item.review,
  ]
    .join(" ")
    .toLowerCase();
  return query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .every((word) => words.includes(word));
}

export function SolarComparison() {
  const [text, setText] = useState("");
  const [product, setProduct] = useState("");
  const [topic, setTopic] = useState("");
  function reset() {
    setText("");
    setProduct("");
    setTopic("");
  }

  useEffect(() => {
    function follow() {
      if (!/^#item-\d{3}$/.test(location.hash)) return;
      const target = document.getElementById(location.hash.slice(1));
      if (!target) return;
      if (!target.getClientRects().length) reset();
      requestAnimationFrame(() => {
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "start" });
      });
    }
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);

  const results = groups.map((group) => ({
    ...group,
    rows: group.items.map((item) => ({
      item,
      show:
        (!topic || group.name === topic) &&
        (!product || item.products.includes(product)) &&
        matches(item, text),
    })),
  }));
  const count = results.reduce(
    (n, group) => n + group.rows.filter((row) => row.show).length,
    0,
  );

  return (
    <section id="compare" aria-labelledby="compare-heading">
      <h2 id="compare-heading">Compare the solar provisions</h2>
      <p>
        These 95 questions break the two proposals into 11 topics. Each link
        opens the first page of the cited lines. Agreement filters show relevant
        questions, including cases where coverage is uncertain.
      </p>
      <div className="solar-filters">
        <label>
          Search all topics
          <input
            type="search"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Try warranty or 083"
          />
        </label>
        <label>
          Agreement
          <select
            value={product}
            onChange={(event) => setProduct(event.target.value)}
          >
            <option value="">All agreements</option>
            {["Purchase", "Lease", "PPA", "Community solar"].map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label>
          Topic
          <select
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
          >
            <option value="">All topics</option>
            {groups.map(({ name }) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <div>
          <output aria-live="polite">
            {count
              ? count + " of 95 questions"
              : "No matches. Try a shorter search."}
          </output>
          <button type="button" onClick={reset}>
            Clear filters
          </button>
        </div>
      </div>
      {results.map(({ name, rows }) => (
        <section
          className="solar-group"
          key={name}
          hidden={!rows.some((row) => row.show)}
        >
          <h3>{name}</h3>
          {rows.map(({ item, show }) => (
            <div
              className="solar-item"
              id={item.id}
              key={item.id}
              hidden={!show}
              tabIndex={-1}
            >
              <h4>
                <a href={"#" + item.id}>
                  {item.id.slice(-3)} · {item.question}
                </a>
              </h4>
              <div className="solar-pair">
                <div>
                  <b>H.450 · Filed</b>
                  <p>{item.filed}</p>
                  <BillLinks bill="H450" refs={item.filedRefs} />
                </div>
                <div>
                  <b>H.5175 · {item.change}</b>
                  <p>{item.house}</p>
                  <BillLinks bill="H5175" refs={item.houseRefs} />
                </div>
              </div>
              <p className="solar-note">
                <strong>SCR review. </strong>
                {item.review}
              </p>
              <a className="solar-back" href="#compare">
                Back to filters ↑
              </a>
            </div>
          ))}
        </section>
      ))}
    </section>
  );
}
