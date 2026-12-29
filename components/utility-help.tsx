import { stateUtility } from "../lib/state-utility";
import styles from "./utility-help.module.css";

export function UtilityHelp({ code }: { code: string }) {
  const { agency, url, guidance, resource } = stateUtility[code];
  return (
    <section className={styles.block} id="utility-bill" aria-labelledby="utility-title">
      <div className={styles.main}>
        <h2 id="utility-title">Electric bill or missing solar credits?</h2>
        <p>{guidance}</p>
        <a href={url} target="_blank" rel="noreferrer">{agency}</a>
        <details>
          <summary>What to ask the utility</summary>
          <p>“For this billing period, how many kilowatt-hours did my meter record going to the grid? Which rate did you use, and where does the credit appear on my bill?”</p>
          <p>Match the dates on the bill and the production report. Electricity used at home can make the amount sent to the grid smaller than total production. Ask which providers and charges the agency covers before filing.</p>
        </details>
      </div>
      {resource && <div className={styles.record}>
        <h3>{resource.title}</h3>
        <p>{resource.description}</p>
        <a href={resource.url} target="_blank" rel="noreferrer">Read the state source</a>
      </div>}
    </section>
  );
}
