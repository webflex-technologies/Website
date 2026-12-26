export default function SolutionVisual({ n }: { n: number }) {
  // 0: Business websites & ecommerce platforms (browser + storefront layout)
  if (n === 0) {
    return (
      <svg className="art" viewBox="0 0 400 300" aria-hidden="true">
        <rect x="24" y="24" width="352" height="252" rx="8" />
        <line x1="24" y1="54" x2="376" y2="54" />
        <circle cx="44" cy="39" r="4" />
        <circle cx="58" cy="39" r="4" />
        <circle cx="72" cy="39" r="4" />
        <rect x="44" y="72" width="190" height="24" rx="3" />
        <rect x="44" y="106" width="140" height="10" rx="2" />
        <rect x="44" y="124" width="110" height="10" rx="2" />
        <rect x="44" y="146" width="76" height="22" rx="11" className="art-fill" />
        <rect x="256" y="72" width="100" height="96" rx="4" />
        <rect x="44" y="190" width="96" height="66" rx="4" />
        <rect x="152" y="190" width="96" height="66" rx="4" />
        <rect x="260" y="190" width="96" height="66" rx="4" />
      </svg>
    );
  }

  // 1: Custom web applications & dashboards (sidebar + KPI cards + chart)
  if (n === 1) {
    return (
      <svg className="art" viewBox="0 0 400 300" aria-hidden="true">
        <rect x="24" y="24" width="352" height="252" rx="8" />
        <line x1="104" y1="24" x2="104" y2="276" />
        <rect x="40" y="44" width="48" height="10" rx="2" />
        <rect x="40" y="72" width="48" height="8" rx="2" />
        <rect x="40" y="92" width="40" height="8" rx="2" />
        <rect x="40" y="112" width="44" height="8" rx="2" />
        <rect x="124" y="44" width="72" height="48" rx="4" />
        <rect x="206" y="44" width="72" height="48" rx="4" />
        <rect x="288" y="44" width="72" height="48" rx="4" />
        <rect x="124" y="108" width="236" height="92" rx="4" />
        <polyline points="140,180 176,156 212,164 252,132 292,144 344,118" />
        <rect x="124" y="214" width="236" height="44" rx="4" />
      </svg>
    );
  }

  // 2: Business process automation systems (node workflow diagram)
  if (n === 2) {
    return (
      <svg className="art" viewBox="0 0 400 300" aria-hidden="true">
        <rect x="34" y="54" width="88" height="48" rx="6" />
        <rect x="156" y="54" width="88" height="48" rx="6" />
        <rect x="278" y="54" width="88" height="48" rx="6" />
        <rect x="156" y="188" width="88" height="48" rx="6" />
        <rect x="278" y="188" width="88" height="48" rx="6" />
        <line x1="122" y1="78" x2="156" y2="78" />
        <line x1="244" y1="78" x2="278" y2="78" />
        <path d="M200 102 V188" />
        <line x1="244" y1="212" x2="278" y2="212" />
        <circle cx="139" cy="78" r="4" className="art-fill" />
        <circle cx="261" cy="78" r="4" className="art-fill" />
        <circle cx="200" cy="145" r="4" className="art-fill" />
        <circle cx="261" cy="212" r="4" className="art-fill" />
      </svg>
    );
  }

  // 3: AI-powered assistants & business tools (chat/search + grounded source)
  if (n === 3) {
    return (
      <svg className="art" viewBox="0 0 400 300" aria-hidden="true">
        <rect x="28" y="28" width="344" height="244" rx="8" />
        <rect x="132" y="48" width="216" height="36" rx="6" />
        <rect x="52" y="100" width="244" height="72" rx="6" />
        <rect x="68" y="116" width="160" height="8" rx="2" />
        <rect x="68" y="132" width="196" height="8" rx="2" />
        <rect x="68" y="148" width="110" height="8" rx="2" />
        <rect x="52" y="186" width="106" height="24" rx="12" />
        <rect x="168" y="186" width="106" height="24" rx="12" />
        <rect x="52" y="226" width="296" height="28" rx="14" />
        <circle cx="332" cy="240" r="6" className="art-fill" />
      </svg>
    );
  }

  // 4: Data extraction & reporting systems (document -> structured table -> report)
  if (n === 4) {
    return (
      <svg className="art" viewBox="0 0 400 300" aria-hidden="true">
        <rect x="30" y="58" width="84" height="114" rx="4" />
        <line x1="44" y1="82" x2="98" y2="82" />
        <line x1="44" y1="100" x2="98" y2="100" />
        <line x1="44" y1="118" x2="84" y2="118" />
        <line x1="44" y1="136" x2="92" y2="136" />
        <line x1="114" y1="115" x2="148" y2="115" />
        <rect x="148" y="48" width="112" height="134" rx="4" />
        <line x1="148" y1="78" x2="260" y2="78" />
        <line x1="148" y1="104" x2="260" y2="104" />
        <line x1="148" y1="130" x2="260" y2="130" />
        <line x1="148" y1="156" x2="260" y2="156" />
        <line x1="204" y1="48" x2="204" y2="182" />
        <line x1="260" y1="115" x2="290" y2="115" />
        <rect x="290" y="58" width="80" height="114" rx="4" />
        <rect x="304" y="128" width="12" height="28" />
        <rect x="324" y="108" width="12" height="48" />
        <rect x="344" y="88" width="12" height="68" />
        <rect x="30" y="210" width="340" height="32" rx="4" />
      </svg>
    );
  }

  // 5: Custom software & integrations (hub-and-spoke API/system architecture)
  return (
    <svg className="art" viewBox="0 0 400 300" aria-hidden="true">
      <circle cx="200" cy="150" r="36" />
      <circle cx="200" cy="150" r="10" className="art-fill" />
      <rect x="44" y="42" width="76" height="42" rx="6" />
      <rect x="280" y="42" width="76" height="42" rx="6" />
      <rect x="44" y="216" width="76" height="42" rx="6" />
      <rect x="280" y="216" width="76" height="42" rx="6" />
      <line x1="120" y1="68" x2="174" y2="125" />
      <line x1="280" y1="68" x2="226" y2="125" />
      <line x1="120" y1="232" x2="174" y2="175" />
      <line x1="280" y1="232" x2="226" y2="175" />
    </svg>
  );
}
