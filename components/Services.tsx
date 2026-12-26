"use client";
import { services } from "@/lib/data";

export default function Services() {
  return services.map(([name, value, offers, get], i) => (
    <details key={name as string} name="service" open={i === 0}>
      <summary><h3>{name}</h3><p>{value}</p></summary>
      <div className="detail">
        <ul>{(offers as string[]).map(o => <li key={o}>{o}</li>)}</ul>
        <div><p><b>You receive:</b> {get}</p>
          <a className="btn" href="#contact" onClick={() => { (document.getElementById("type") as HTMLSelectElement).value = name as string; }}>Discuss your idea</a></div>
      </div>
    </details>
  ));
}
