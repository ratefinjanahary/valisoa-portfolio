const books = [
  { x: 40, y: 292, w: 26, h: 108, c: "fill-primary" },
  { x: 70, y: 312, w: 20, h: 88, c: "fill-muted-foreground" },
  { x: 94, y: 280, w: 30, h: 120, c: "fill-muted" },
  { x: 128, y: 304, w: 22, h: 96, c: "fill-primary/60" },
];

export default function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 480 440"
      role="img"
      aria-label="Courbe de ventes, ticket de commande et livres, inspirés de mes projets"
      className="h-auto w-full max-w-xl"
    >
      {/* Lumina : courbe de ventes */}
      <g>
        <rect x="30" y="24" width="370" height="240" rx="14" className="fill-card stroke-border" strokeWidth="2" />
        <path d="M30 64H400" className="stroke-border" strokeWidth="2" />
        {[54, 72, 90].map((cx) => (
          <circle key={cx} cx={cx} cy="44" r="5" className="fill-muted-foreground/50" />
        ))}
        <path d="M56 110H374M56 154H374M56 198H374" className="stroke-border" strokeDasharray="4 6" />
        <path d="M56 222L110 184L158 196L212 140L262 160L316 108L374 88V238H56Z" className="fill-primary/15" />
        <path
          d="M56 222L110 184L158 196L212 140L262 160L316 108L374 88"
          fill="none"
          className="stroke-primary"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="374" cy="88" r="7" className="fill-background stroke-primary" strokeWidth="4" />
      </g>

      {/* InstaPlate : ticket de commande */}
      <g transform="rotate(5 370 290)">
        <path
          d="M290 170H450V398L434 386L418 398L402 386L386 398L370 386L354 398L338 386L322 398L306 386L290 398Z"
          className="fill-card stroke-border"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect x="310" y="192" width="70" height="10" rx="5" className="fill-foreground" />
        {[228, 256, 284].map((y) => (
          <g key={y}>
            <rect x="310" y={y} width="72" height="8" rx="4" className="fill-muted-foreground/40" />
            <rect x="404" y={y} width="26" height="8" rx="4" className="fill-muted-foreground/70" />
          </g>
        ))}
        <path d="M310 318H430" className="stroke-border" strokeWidth="2" strokeDasharray="5 5" />
        <rect x="310" y="338" width="44" height="12" rx="6" className="fill-foreground" />
        <rect x="384" y="338" width="46" height="12" rx="6" className="fill-primary" />
      </g>

      {/* Bibli : livres sur une étagère */}
      <g>
        {books.map((b) => (
          <g key={b.x}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="3" className={b.c} />
            <rect x={b.x + 5} y={b.y + 14} width={b.w - 10} height="5" rx="2" className="fill-background/70" />
          </g>
        ))}
        <rect x="170" y="296" width="24" height="106" rx="3" transform="rotate(-18 170 400)" className="fill-foreground/80" />
        <path d="M24 402H236" className="stroke-foreground" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}