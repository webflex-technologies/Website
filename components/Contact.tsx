"use client";
import { useEffect, useRef, useState } from "react";
import { site, services } from "@/lib/data";

const OPTIONS = ["Not sure yet", ...services.map((x) => x[0])];

export default function Contact() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [selected, setSelected] = useState("");
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointerDown(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true); setStatus("Sending…");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const data = await res.json();
      setStatus(data.message);
      if (res.ok) {
        form.reset();
        setSelected("");
      }
    } catch { setStatus("Couldn’t send. Check your connection and try again."); }
    setBusy(false);
  }
  async function copy() {
    try { await navigator.clipboard.writeText(site.email); setStatus("Email address copied."); }
    catch { setStatus(`Copy this address: ${site.email}`); }
  }
  return (
    <>
      <form onSubmit={send}>
        <label>Your name<input name="name" required maxLength={100} autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
        <div className="wide">
          <label id="type-label">What can we help with?</label>
          <div className="select-wrap" ref={dropdownRef}>
            <input type="hidden" name="type" value={selected} />
            <button
              type="button"
              className={`select-trigger${open ? " open" : ""}`}
              aria-labelledby="type-label"
              aria-haspopup="listbox"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span>{selected || "Not sure yet"}</span>
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M2.5 5.25L7 9.75L11.5 5.25" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {open && (
              <ul className="select-menu" role="listbox" aria-labelledby="type-label">
                {OPTIONS.map((opt) => {
                  const val = opt === "Not sure yet" ? "" : opt;
                  const isSelected = selected === val;
                  return (
                    <li key={opt} role="option" aria-selected={isSelected}>
                      <button
                        type="button"
                        className={`select-option${isSelected ? " active" : ""}`}
                        onClick={() => {
                          setSelected(val);
                          setOpen(false);
                        }}
                      >
                        {opt}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
        <label className="wide">Tell us your challenge<textarea name="description" required minLength={10} maxLength={4000} rows={4} /></label>
        <label className="wide">Budget (optional)<input name="budget" maxLength={100} /></label>
        <input name="website" className="trap" tabIndex={-1} autoComplete="off" aria-hidden />
        <button className="btn" disabled={busy}>Send enquiry</button>
        <p role="status" className="wide">{status}</p>
      </form>
      {site.email && <p><a href={`mailto:${site.email}`}>{site.email}</a> <button className="btn" onClick={copy}>Copy email</button></p>}
      <p>{site.github && <a href={site.github}>GitHub </a>}{site.linkedin && <a href={site.linkedin}>LinkedIn</a>}</p>
    </>
  );
}
